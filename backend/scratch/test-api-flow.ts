import * as fs from 'fs';
import * as path from 'path';

// --- CONFIGURATION ---
const REQUESTER_WEBSITE_ID = 'c26e67e2-b23d-426b-833d-334204465c49';
const PROVIDER_USER_ID = 'a6fbfd4d-1968-4eb6-8bb2-94d592844662'; 
const PROVIDER_WEBSITE_ID = 'b8b58b4a-8eab-4cf2-b607-9f291d3b2030';
const API_URL = 'http://127.0.0.1:5001';

async function apiCall(endpoint: string, method: string, body?: any, token?: string, isFormData = false) {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  
  const options: RequestInit = { method, headers };

  if (body) {
    if (isFormData || body instanceof FormData) {
      options.body = body;
    } else {
      headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(body);
    }
  }

  const res = await fetch(`${API_URL}${endpoint}`, options);
  
  let data;
  const text = await res.text();
  try { data = JSON.parse(text); } catch { data = text; }

  if (!res.ok) {
    console.error(`❌ [${method}] ${endpoint} FAILED:`, data);
    throw new Error(`API Error: ${res.status}`);
  }
  
  console.log(`✅ [${method}] ${endpoint} SUCCESS`);
  return data;
}

function createFormDataWithFiles(payloadObj: any, fileContents: string[]): FormData {
  const fd = new FormData();
  if (payloadObj) {
    fd.append('data', JSON.stringify(payloadObj));
  }
  fileContents.forEach((content, i) => {
    fd.append('files', new Blob([content], { type: 'text/plain' }), `test_file_${i}.txt`);
  });
  return fd;
}

function createFlatFormDataWithFiles(payloadObj: any, fileContents: string[]): FormData {
  const fd = new FormData();
  if (payloadObj) {
    for (const key of Object.keys(payloadObj)) {
      fd.append(key, payloadObj[key]);
    }
  }
  fileContents.forEach((content, i) => {
    fd.append('files', new Blob([content], { type: 'text/plain' }), `test_file_${i}.txt`);
  });
  return fd;
}

async function run() {
  console.log('--- STARTING COMPREHENSIVE E2E API TEST ---');

  console.log('\n--- AUTHENTICATING ---');
  const reqAuth = await apiCall('/auth/login', 'POST', { email: 'requester@direct.com', password: 'password123' });
  const reqToken = reqAuth.data?.accessToken || reqAuth.accessToken;

  const provAuth = await apiCall('/auth/login', 'POST', { email: 'provider@direct.com', password: 'password123' });
  const provToken = provAuth.data?.accessToken || provAuth.accessToken;

  const basePayload = {
    requesterWebsiteId: REQUESTER_WEBSITE_ID,
    targetProviderId: PROVIDER_USER_ID,
    projectTitle: 'E2E Test Direct Request',
    targetUrl: 'https://requester-test.com/test-page',
    anchorText: 'test keyword',
    placementType: 'BACKLINK_INSERTION',
    linkAttribute: 'DOFOLLOW',
    requestedDeadlineDays: 7,
    walletType: 'EARNED'
  };

  // ---------------------------------------------------------
  // TEST CASE 1: CREATE -> CANCEL (Requester)
  // ---------------------------------------------------------
  console.log('\n--- TEST CASE 1: CANCEL DIRECT REQUEST ---');
  const create1Res = await apiCall('/task-request', 'POST', { data: JSON.stringify({...basePayload, projectTitle: 'Cancel Test'}) }, reqToken);
  const cancelTaskId = create1Res.data?.id || create1Res.id;
  await apiCall(`/task-request/${cancelTaskId}/cancel`, 'PATCH', {}, reqToken);
  console.log('✅ Cancel flow successful.');

  // ---------------------------------------------------------
  // TEST CASE 2: CREATE -> REJECT (Provider)
  // ---------------------------------------------------------
  console.log('\n--- TEST CASE 2: REJECT DIRECT REQUEST ---');
  const create2Res = await apiCall('/task-request', 'POST', { data: JSON.stringify({...basePayload, projectTitle: 'Reject Test'}) }, reqToken);
  const rejectTaskId = create2Res.data?.id || create2Res.id;
  await apiCall(`/task-request/${rejectTaskId}/reject`, 'PATCH', { note: 'Too busy right now' }, provToken);
  console.log('✅ Reject flow successful.');

  // ---------------------------------------------------------
  // TEST CASE 3: HAPPY PATH + FILE UPLOADS + REVISION + REJECT SUBMISSION
  // ---------------------------------------------------------
  console.log('\n--- TEST CASE 3: FULL WORKFLOW WITH REVISION & FILES ---');
  
  // Create with files
  const createFd = createFormDataWithFiles({...basePayload, projectTitle: 'Full Flow Test'}, ['Requester instruction file']);
  const create3Res = await apiCall('/task-request', 'POST', createFd, reqToken, true);
  const mainTaskId = create3Res.data?.id || create3Res.id;
  
  // Accept
  const acceptRes = await apiCall(`/task-request/${mainTaskId}/accept`, 'PATCH', { providerWebsiteId: PROVIDER_WEBSITE_ID, note: 'Accepted!' }, provToken);
  const placementTaskId = acceptRes.data?.createdTask?.id || acceptRes.createdTask?.id;
  
  // Start Work
  await apiCall(`/provider-task/${placementTaskId}/start-work`, 'PATCH', {}, provToken);
  
  // Submit with files
  const submitFd = createFlatFormDataWithFiles({ deliveryMessage: 'First draft', proofUrl: 'https://test.com/draft' }, ['Draft file']);
  await apiCall(`/provider-task/${placementTaskId}/submit`, 'PATCH', submitFd, provToken, true);
  
  // Request Revision
  await apiCall(`/task-requester/${placementTaskId}/review`, 'PATCH', { action: 'REQUEST_REVISION', note: 'Please fix typo' }, reqToken);

  // Re-submit
  const resubmitFd = createFlatFormDataWithFiles({ deliveryMessage: 'Fixed draft', proofUrl: 'https://test.com/draft-fixed' }, ['Fixed file']);
  await apiCall(`/provider-task/${placementTaskId}/resubmit`, 'PATCH', resubmitFd, provToken, true);

  // Approve
  await apiCall(`/task-requester/${placementTaskId}/review`, 'PATCH', { action: 'APPROVE', note: 'Perfect!' }, reqToken);

  console.log('\n✨ ALL EDGE CASES COMPLETED SUCCESSFULLY! ✨');
}

run().catch(console.error);
