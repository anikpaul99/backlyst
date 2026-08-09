#!/bin/bash
./node_modules/.bin/prisma migrate dev --name init_taxonomy --create-only
