const { TextEncoder, TextDecoder } = require('node:util')

const {
  ReadableStream,
  WritableStream,
  TransformStream,
} = require('node:stream/web')

const {
  BroadcastChannel,
  MessagePort,
} = require('node:worker_threads')

const { Blob, File } = require('node:buffer')

Object.assign(globalThis, {
  TextEncoder,
  TextDecoder,
  ReadableStream,
  WritableStream,
  TransformStream,
  BroadcastChannel,
  MessagePort,
  Blob,
  File,
})

const {
  fetch,
  Headers,
  FormData,
  Request,
  Response,
} = require('undici')

Object.assign(globalThis, {
  fetch,
  Headers,
  FormData,
  Request,
  Response,
})