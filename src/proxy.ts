import { NextResponse, type NextRequest } from 'next/server'

/**
 * Endpoints that act for the admin. A page on another site can make a visitor's browser POST plain
 * text or a form, but not JSON, so these only take JSON.
 */
const JSON_ONLY = /^\/api\/(monitors|alerts|mcp)(\/|$)/

/** Every page and endpoint is open. The only check left is that the admin endpoints take JSON. */
export function proxy(request: NextRequest): NextResponse {
	const json = request.headers.get('content-type')?.includes('application/json')
	if (request.method === 'POST' && JSON_ONLY.test(request.nextUrl.pathname) && !json) {
		return NextResponse.json(
			{ error: 'Send JSON, with Content-Type: application/json.' },
			{ status: 415 }
		)
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/((?!_next/|favicon.ico|icon.svg).*)']
}
