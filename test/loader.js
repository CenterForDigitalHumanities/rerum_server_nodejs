/**
 * Test loader for node:test framework.
 * Redirects the production database module to a test double.
 * Registered in-thread by test/bootstrap.js via module.registerHooks(),
 * so the resolve hook must stay synchronous.
 *
 * @module test/loader
 */

const rootUrl = new URL('../', import.meta.url)
const mockDatabaseUrl = new URL('../database/__mocks__/index.js', import.meta.url)

export function resolve(specifier, context, nextResolve) {
  if (specifier.endsWith('/database/index.js') || specifier === './database/index.js') {
    const resolved = new URL(specifier, context.parentURL ?? rootUrl)
    if (resolved.pathname.endsWith('/database/index.js')) {
      return {
        shortCircuit: true,
        url: mockDatabaseUrl.href
      }
    }
  }

  return nextResolve(specifier, context)
}
