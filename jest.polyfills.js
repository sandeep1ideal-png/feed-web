const { TextDecoder, TextEncoder } = require('node:util')
const { ReadableStream, WritableStream, TransformStream } = require('node:stream/web')
const { Blob, File } = require('node:buffer')
const { BroadcastChannel } = require('worker_threads')

Object.defineProperties(globalThis, {
    TextDecoder: { value: TextDecoder, writable: true, configurable: true },
    TextEncoder: { value: TextEncoder, writable: true, configurable: true },
    ReadableStream: { value: ReadableStream, writable: true, configurable: true },
    WritableStream: { value: WritableStream, writable: true, configurable: true },
    TransformStream: { value: TransformStream, writable: true, configurable: true },
    Blob: { value: Blob, writable: true, configurable: true },
    File: { value: File, writable: true, configurable: true },
    BroadcastChannel: { value: BroadcastChannel, writable: true, configurable: true },
})

const { fetch, Headers, FormData, Request, Response } = require('undici')

Object.defineProperties(globalThis, {
    fetch: { value: fetch, writable: true, configurable: true },
    Headers: { value: Headers, writable: true, configurable: true },
    FormData: { value: FormData, writable: true, configurable: true },
    Request: { value: Request, writable: true, configurable: true },
    Response: { value: Response, writable: true, configurable: true },
})
