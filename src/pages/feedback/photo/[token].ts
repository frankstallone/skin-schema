import type { APIRoute } from 'astro';
import { downloadPhoto } from '../../../../netlify/lib/feedback-photos';

export const prerender = false;

export const GET: APIRoute = ({ params }) => downloadPhoto(params.token);
