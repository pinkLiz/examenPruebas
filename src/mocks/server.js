import {setupServer} from 'msw/node'
import {handles} from './handles'


export const server = setupServer(...handles)

