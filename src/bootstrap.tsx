/**
 * Federation entry — the only thing the shell loads. Keep this file trivial
 * so the build pipeline can't lose anything important between source and
 * federated output. The real component lives in OrdersApp.tsx.
 */
export { default } from './OrdersApp'
