import '@testing-library/jest-dom'
import { server } from './mocks/server'
import { afterAll, afterEach, beforeAll } from 'vitest'


console.log("Entro a msw");


beforeAll(()=>server.listen());

afterEach(()=> server.resetHandlers())

afterAll(()=> server.close());