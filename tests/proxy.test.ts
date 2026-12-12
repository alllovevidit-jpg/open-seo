import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { proxy } from '../src/proxy'

interface RequestOptions {
	method?: string
	body?: string
	headers?: Record<string, string>
}

const request = (path: string, options: RequestOptions = {}) =>
	new NextRequest(`http://localhost:3000${path}`, options)

afterEach(() => {
	vi.unstubAllEnvs()
})

describe('proxy', () => {
	it('never asks for a login, even when ADMIN_PASSWORD is set', () => {
		vi.stubEnv('ADMIN_PASSWORD', 'secret')

		for (const path of ['/', '/about', '/history', '/crawls', '/monitors', '/settings']) {
			const response = proxy(request(path))
			expect(response.status).toBe(200)
			expect(response.headers.get('www-authenticate')).toBeNull()
		}
	})

	it('leaves the API open', () => {
		expect(proxy(request('/api/settings')).status).toBe(200)
		expect(proxy(request('/api/reports')).status).toBe(200)
	})

	it('still only takes JSON on the endpoints that act for the admin', () => {
		const text = proxy(request('/api/monitors', { method: 'POST', body: 'x' }))
		expect(text.status).toBe(415)

		const json = proxy(
			request('/api/monitors', {
				method: 'POST',
				body: '{}',
				headers: { 'content-type': 'application/json' }
			})
		)
		expect(json.status).toBe(200)
	})
})
