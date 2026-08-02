const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.CnK9GucL.js",app:"_app/immutable/entry/app.Dif3FfiZ.js",imports:["_app/immutable/entry/start.CnK9GucL.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/entry/app.Dif3FfiZ.js","_app/immutable/chunks/Dw47ToxS.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/BPSQu5cl.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/CYkRceSp.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./chunks/0-D8iIme0g.js')),
			__memo(() => import('./chunks/1-D51O2Zd5.js')),
			__memo(() => import('./chunks/2-kd4nQ4p4.js')),
			__memo(() => import('./chunks/3-C-2ToHPm.js')),
			__memo(() => import('./chunks/4-B2LWJggn.js')),
			__memo(() => import('./chunks/5-CgDZPP7v.js')),
			__memo(() => import('./chunks/6--699Ao6O.js')),
			__memo(() => import('./chunks/7-yMT5Zp1s.js')),
			__memo(() => import('./chunks/8-DAgpdCis.js')),
			__memo(() => import('./chunks/9-CJ6vKk6j.js')),
			__memo(() => import('./chunks/10-D0k9pgs5.js')),
			__memo(() => import('./chunks/11-C5G-XKwB.js')),
			__memo(() => import('./chunks/12-CNeMQkQz.js')),
			__memo(() => import('./chunks/13-DbpJqhM3.js')),
			__memo(() => import('./chunks/14-OAOjb-Xm.js')),
			__memo(() => import('./chunks/15-DuTgHtAu.js')),
			__memo(() => import('./chunks/16-DVA7Xfpa.js')),
			__memo(() => import('./chunks/17-B-M7N-HG.js')),
			__memo(() => import('./chunks/18-CNpC9aSv.js')),
			__memo(() => import('./chunks/19-DRcpeoR5.js')),
			__memo(() => import('./chunks/20-Dwlkzf6s.js')),
			__memo(() => import('./chunks/21-qZ9FF-PI.js')),
			__memo(() => import('./chunks/22-CkLGmy47.js')),
			__memo(() => import('./chunks/23-BjirYMd7.js')),
			__memo(() => import('./chunks/24-DVdrMQOp.js')),
			__memo(() => import('./chunks/25-QgVdNrHJ.js')),
			__memo(() => import('./chunks/26-Cs8HbS2g.js')),
			__memo(() => import('./chunks/27-DuAZVOuv.js')),
			__memo(() => import('./chunks/28-Cm-JBCK8.js')),
			__memo(() => import('./chunks/29-kGVbtt4v.js')),
			__memo(() => import('./chunks/30-teUQbdvo.js')),
			__memo(() => import('./chunks/31-CCqNereU.js')),
			__memo(() => import('./chunks/32-DPAy7-It.js')),
			__memo(() => import('./chunks/33-PiW2VIs1.js')),
			__memo(() => import('./chunks/34-Cs1ciWuR.js')),
			__memo(() => import('./chunks/35-C0zpnuI0.js')),
			__memo(() => import('./chunks/36-B2-cVsGv.js')),
			__memo(() => import('./chunks/37-ezgWGsrc.js')),
			__memo(() => import('./chunks/38-BaXMUle3.js')),
			__memo(() => import('./chunks/39-PUmY98F7.js')),
			__memo(() => import('./chunks/40-Dt5s_tmV.js')),
			__memo(() => import('./chunks/41-B8kNOzEL.js')),
			__memo(() => import('./chunks/42-B-0IPcJx.js')),
			__memo(() => import('./chunks/43-vkL0abB4.js')),
			__memo(() => import('./chunks/44-cpHSKlQO.js')),
			__memo(() => import('./chunks/45-BuOjT5p3.js')),
			__memo(() => import('./chunks/46-CimCVTGp.js')),
			__memo(() => import('./chunks/47-RnGMEEmh.js')),
			__memo(() => import('./chunks/48-NCD1z2Vg.js')),
			__memo(() => import('./chunks/49-D49-52Nb.js')),
			__memo(() => import('./chunks/50-GG2u_gJn.js')),
			__memo(() => import('./chunks/51-DyV3VSMa.js')),
			__memo(() => import('./chunks/52-D5fb3FrX.js')),
			__memo(() => import('./chunks/53-pXaeyr73.js')),
			__memo(() => import('./chunks/54-DYsBNFA2.js')),
			__memo(() => import('./chunks/55-BYyM8JwG.js')),
			__memo(() => import('./chunks/56-Cml_UY7K.js')),
			__memo(() => import('./chunks/57-CRE7i6E8.js')),
			__memo(() => import('./chunks/58-DB_qVTM4.js')),
			__memo(() => import('./chunks/59-CB3YmMEw.js')),
			__memo(() => import('./chunks/60-Cip4vaOa.js')),
			__memo(() => import('./chunks/61-LKYMqlzh.js')),
			__memo(() => import('./chunks/62-DVGXOfYk.js')),
			__memo(() => import('./chunks/63-BvuE5_fh.js')),
			__memo(() => import('./chunks/64-B9YUtSOO.js')),
			__memo(() => import('./chunks/65-BkwcOUd4.js')),
			__memo(() => import('./chunks/66-A3CQ_3qU.js')),
			__memo(() => import('./chunks/67-gdRMmmI3.js')),
			__memo(() => import('./chunks/68-CokD0q0R.js')),
			__memo(() => import('./chunks/69-CJXxs8fs.js')),
			__memo(() => import('./chunks/70-0jUOwm5K.js')),
			__memo(() => import('./chunks/71-BrycFn30.js')),
			__memo(() => import('./chunks/72-BFpxXhZP.js')),
			__memo(() => import('./chunks/73-BL4FT9qi.js')),
			__memo(() => import('./chunks/74-Bpe9Mibl.js')),
			__memo(() => import('./chunks/75-Dh6jfPla.js')),
			__memo(() => import('./chunks/76-Cb6s3WJx.js')),
			__memo(() => import('./chunks/77-C3kVBC_q.js')),
			__memo(() => import('./chunks/78-CMZ_xGnI.js')),
			__memo(() => import('./chunks/79-Bxfl451F.js')),
			__memo(() => import('./chunks/80-Ddxb0qwl.js')),
			__memo(() => import('./chunks/81-BMph34Lj.js')),
			__memo(() => import('./chunks/82-BUcNzVAW.js')),
			__memo(() => import('./chunks/83-DDCPSc-C.js')),
			__memo(() => import('./chunks/84-6ekZyONy.js')),
			__memo(() => import('./chunks/85-DkdmN8Wg.js')),
			__memo(() => import('./chunks/86-BQSEgWq_.js')),
			__memo(() => import('./chunks/87-B8PPtBjl.js')),
			__memo(() => import('./chunks/88-5L0x_imJ.js')),
			__memo(() => import('./chunks/89-DKgi_H9I.js')),
			__memo(() => import('./chunks/90-ZHF_OCES.js')),
			__memo(() => import('./chunks/91-Cz_eEYcp.js')),
			__memo(() => import('./chunks/92-C3eDKewc.js')),
			__memo(() => import('./chunks/93-BOOy2y7k.js')),
			__memo(() => import('./chunks/94-CZii4tso.js')),
			__memo(() => import('./chunks/95-CIGaIhJe.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/(admin)/announcements",
				pattern: /^\/announcements\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 80 },
				endpoint: null
			},
			{
				id: "/(admin)/api-keys",
				pattern: /^\/api-keys\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 63 },
				endpoint: null
			},
			{
				id: "/api/accessibility/check",
				pattern: /^\/api\/accessibility\/check\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-cJVPf6zg.js'))
			},
			{
				id: "/api/cleanup",
				pattern: /^\/api\/cleanup\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-dTEHn37x.js'))
			},
			{
				id: "/api/cron/auto-archive",
				pattern: /^\/api\/cron\/auto-archive\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-2F0bHMrK.js'))
			},
			{
				id: "/api/cron/escalation",
				pattern: /^\/api\/cron\/escalation\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-CEbjbtZL.js'))
			},
			{
				id: "/api/cron/export-cleanup",
				pattern: /^\/api\/cron\/export-cleanup\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-CYVuqrhL.js'))
			},
			{
				id: "/api/cron/scheduled-exports",
				pattern: /^\/api\/cron\/scheduled-exports\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-B2r7Bon1.js'))
			},
			{
				id: "/(admin)/api/db-check",
				pattern: /^\/api\/db-check\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-i0lnuOtM.js'))
			},
			{
				id: "/(admin)/api/db-schema",
				pattern: /^\/api\/db-schema\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-D0v3bq_V.js'))
			},
			{
				id: "/api/docs/[filename]",
				pattern: /^\/api\/docs\/([^/]+?)\/?$/,
				params: [{"name":"filename","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-pgIFrRy_.js'))
			},
			{
				id: "/api/entries/stream",
				pattern: /^\/api\/entries\/stream\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-8eYMkNZm.js'))
			},
			{
				id: "/api/forms/[id]/calendar",
				pattern: /^\/api\/forms\/([^/]+?)\/calendar\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-VU6zghsY.js'))
			},
			{
				id: "/api/forms/[id]/css-vars",
				pattern: /^\/api\/forms\/([^/]+?)\/css-vars\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-DFC8k-1B.js'))
			},
			{
				id: "/api/forms/[id]/definition",
				pattern: /^\/api\/forms\/([^/]+?)\/definition\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-CFLWTEox.js'))
			},
			{
				id: "/api/forms/[id]/excel-template",
				pattern: /^\/api\/forms\/([^/]+?)\/excel-template\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-0egVBL3Y.js'))
			},
			{
				id: "/api/forms/[id]/export",
				pattern: /^\/api\/forms\/([^/]+?)\/export\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-pOq5HssJ.js'))
			},
			{
				id: "/api/forms/[id]/grid-source",
				pattern: /^\/api\/forms\/([^/]+?)\/grid-source\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BIpDU__s.js'))
			},
			{
				id: "/api/forms/[id]/grid-status",
				pattern: /^\/api\/forms\/([^/]+?)\/grid-status\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-DJYGiR1r.js'))
			},
			{
				id: "/api/forms/[id]/i18n",
				pattern: /^\/api\/forms\/([^/]+?)\/i18n\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts--B49myBg.js'))
			},
			{
				id: "/api/forms/[id]/json-schema",
				pattern: /^\/api\/forms\/([^/]+?)\/json-schema\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-DVXyolSL.js'))
			},
			{
				id: "/api/forms/[id]/lint",
				pattern: /^\/api\/forms\/([^/]+?)\/lint\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BT8QQDPP.js'))
			},
			{
				id: "/api/forms/[id]/mock-data",
				pattern: /^\/api\/forms\/([^/]+?)\/mock-data\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-B_z78j1W.js'))
			},
			{
				id: "/api/forms/[id]/openapi",
				pattern: /^\/api\/forms\/([^/]+?)\/openapi\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BwyaThfv.js'))
			},
			{
				id: "/api/forms/[id]/repeat-child",
				pattern: /^\/api\/forms\/([^/]+?)\/repeat-child\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-C3K-8uae.js'))
			},
			{
				id: "/api/forms/[id]/types",
				pattern: /^\/api\/forms\/([^/]+?)\/types\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BLpfrA5H.js'))
			},
			{
				id: "/api/forms/[id]/watch",
				pattern: /^\/api\/forms\/([^/]+?)\/watch\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Ce-YG9ql.js'))
			},
			{
				id: "/api/forms/[id]/zod-schema",
				pattern: /^\/api\/forms\/([^/]+?)\/zod-schema\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BrpAT1aJ.js'))
			},
			{
				id: "/api/health",
				pattern: /^\/api\/health\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-D2Rw7nsO.js'))
			},
			{
				id: "/api/health/form/[formId]",
				pattern: /^\/api\/health\/form\/([^/]+?)\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-U_UF-1B_.js'))
			},
			{
				id: "/api/hooks/[formId]",
				pattern: /^\/api\/hooks\/([^/]+?)\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-XKhVY8ry.js'))
			},
			{
				id: "/api/logout",
				pattern: /^\/api\/logout\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-CQTC8M7r.js'))
			},
			{
				id: "/api/reactions/[formId]",
				pattern: /^\/api\/reactions\/([^/]+?)\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-ClNrsfsv.js'))
			},
			{
				id: "/api/sandbox/submit",
				pattern: /^\/api\/sandbox\/submit\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Cj8qrwqd.js'))
			},
			{
				id: "/api/sdk/embed-react.js",
				pattern: /^\/api\/sdk\/embed-react\.js\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts--IGv33kx.js'))
			},
			{
				id: "/api/sdk/embed.js",
				pattern: /^\/api\/sdk\/embed\.js\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-C_QMom53.js'))
			},
			{
				id: "/api/sdk/vue",
				pattern: /^\/api\/sdk\/vue\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Dfcv7nXA.js'))
			},
			{
				id: "/api/sql/[id]/run",
				pattern: /^\/api\/sql\/([^/]+?)\/run\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-WjDa2UTW.js'))
			},
			{
				id: "/api/translate",
				pattern: /^\/api\/translate\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Brr1PiXn.js'))
			},
			{
				id: "/api/v1/forms",
				pattern: /^\/api\/v1\/forms\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Jf-aGHmv.js'))
			},
			{
				id: "/api/v1/forms/[id]",
				pattern: /^\/api\/v1\/forms\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-dTuFr4fO.js'))
			},
			{
				id: "/api/v1/forms/[id]/entries",
				pattern: /^\/api\/v1\/forms\/([^/]+?)\/entries\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-CbHbKdt8.js'))
			},
			{
				id: "/api/validate/custom",
				pattern: /^\/api\/validate\/custom\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Ben46LOk.js'))
			},
			{
				id: "/api/weather/current",
				pattern: /^\/api\/weather\/current\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BvTGdjQY.js'))
			},
			{
				id: "/(admin)/approval",
				pattern: /^\/approval\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 66 },
				endpoint: null
			},
			{
				id: "/(admin)/audit-logs",
				pattern: /^\/audit-logs\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 64 },
				endpoint: null
			},
			{
				id: "/(admin)/backup",
				pattern: /^\/backup\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/(admin)/backup/csv",
				pattern: /^\/backup\/csv\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-1dsYGoLk.js'))
			},
			{
				id: "/catalog",
				pattern: /^\/catalog\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 95 },
				endpoint: null
			},
			{
				id: "/(admin)/categories",
				pattern: /^\/categories\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 36 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance",
				pattern: /^\/compliance\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 67 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance/audit-report",
				pattern: /^\/compliance\/audit-report\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 70 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance/co2-report",
				pattern: /^\/compliance\/co2-report\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 75 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance/gdpr-delete",
				pattern: /^\/compliance\/gdpr-delete\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 71 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance/pp-consent-log",
				pattern: /^\/compliance\/pp-consent-log\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 68 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance/report",
				pattern: /^\/compliance\/report\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 74 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance/sla-dashboard",
				pattern: /^\/compliance\/sla-dashboard\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 72 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance/terms",
				pattern: /^\/compliance\/terms\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 69 },
				endpoint: null
			},
			{
				id: "/(admin)/compliance/training-cert",
				pattern: /^\/compliance\/training-cert\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 73 },
				endpoint: null
			},
			{
				id: "/(admin)/conversions",
				pattern: /^\/conversions\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 59 },
				endpoint: null
			},
			{
				id: "/(admin)/dashboard",
				pattern: /^\/dashboard\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/(admin)/data-management",
				pattern: /^\/data-management\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 85 },
				endpoint: null
			},
			{
				id: "/(admin)/external-db",
				pattern: /^\/external-db\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 62 },
				endpoint: null
			},
			{
				id: "/favicon",
				pattern: /^\/favicon\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-B8Dp9vxp.js'))
			},
			{
				id: "/(admin)/forms",
				pattern: /^\/forms\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/drafts",
				pattern: /^\/forms\/drafts\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 33 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]",
				pattern: /^\/forms\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 8 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/analytics",
				pattern: /^\/forms\/([^/]+?)\/analytics\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 14 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/analytics/advanced",
				pattern: /^\/forms\/([^/]+?)\/analytics\/advanced\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 16 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/analytics/clustering",
				pattern: /^\/forms\/([^/]+?)\/analytics\/clustering\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 17 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/analytics/cohort",
				pattern: /^\/forms\/([^/]+?)\/analytics\/cohort\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 18 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/analytics/cost-estimate",
				pattern: /^\/forms\/([^/]+?)\/analytics\/cost-estimate\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 19 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/analytics/cross-tab",
				pattern: /^\/forms\/([^/]+?)\/analytics\/cross-tab\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 15 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/analytics/ranking",
				pattern: /^\/forms\/([^/]+?)\/analytics\/ranking\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 20 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/api-docs",
				pattern: /^\/forms\/([^/]+?)\/api-docs\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 26 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/code-samples",
				pattern: /^\/forms\/([^/]+?)\/code-samples\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 30 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/deprecate",
				pattern: /^\/forms\/([^/]+?)\/deprecate\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 29 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/diff",
				pattern: /^\/forms\/([^/]+?)\/diff\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 23 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/discussion",
				pattern: /^\/forms\/([^/]+?)\/discussion\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 31 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/edit-requests",
				pattern: /^\/forms\/([^/]+?)\/edit-requests\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 25 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/embed",
				pattern: /^\/forms\/([^/]+?)\/embed\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 21 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/entries",
				pattern: /^\/forms\/([^/]+?)\/entries\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 9 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/entries/attachments",
				pattern: /^\/forms\/([^/]+?)\/entries\/attachments\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BLxaAimL.js'))
			},
			{
				id: "/(admin)/forms/[id]/entries/export",
				pattern: /^\/forms\/([^/]+?)\/entries\/export\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-D8f3dUwp.js'))
			},
			{
				id: "/(admin)/forms/[id]/entries/[entryId]",
				pattern: /^\/forms\/([^/]+?)\/entries\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false},{"name":"entryId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 10 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/entries/[entryId]/receipt",
				pattern: /^\/forms\/([^/]+?)\/entries\/([^/]+?)\/receipt\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false},{"name":"entryId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 11 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/pre-publish-checklist",
				pattern: /^\/forms\/([^/]+?)\/pre-publish-checklist\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 27 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/preview",
				pattern: /^\/forms\/([^/]+?)\/preview\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 12 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/print",
				pattern: /^\/forms\/([^/]+?)\/print\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 13 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/profiler",
				pattern: /^\/forms\/([^/]+?)\/profiler\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 32 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/review-comments",
				pattern: /^\/forms\/([^/]+?)\/review-comments\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 24 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/review-request",
				pattern: /^\/forms\/([^/]+?)\/review-request\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 28 },
				endpoint: null
			},
			{
				id: "/(admin)/forms/[id]/versions",
				pattern: /^\/forms\/([^/]+?)\/versions\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 22 },
				endpoint: null
			},
			{
				id: "/(admin)/formulas",
				pattern: /^\/formulas\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 38 },
				endpoint: null
			},
			{
				id: "/(input)/form/[formId]",
				pattern: /^\/form\/([^/]+?)\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,3,], errors: [1,,], leaf: 87 },
				endpoint: null
			},
			{
				id: "/(input)/form/[formId]/coming-soon",
				pattern: /^\/form\/([^/]+?)\/coming-soon\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,3,], errors: [1,,], leaf: 91 },
				endpoint: null
			},
			{
				id: "/(input)/form/[formId]/complete",
				pattern: /^\/form\/([^/]+?)\/complete\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,3,], errors: [1,,], leaf: 88 },
				endpoint: null
			},
			{
				id: "/(input)/form/[formId]/draft",
				pattern: /^\/form\/([^/]+?)\/draft\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,3,], errors: [1,,], leaf: 89 },
				endpoint: null
			},
			{
				id: "/form/[formId]/login",
				pattern: /^\/form\/([^/]+?)\/login\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 94 },
				endpoint: null
			},
			{
				id: "/(input)/form/[formId]/password",
				pattern: /^\/form\/([^/]+?)\/password\/?$/,
				params: [{"name":"formId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,3,], errors: [1,,], leaf: 90 },
				endpoint: null
			},
			{
				id: "/(admin)/import",
				pattern: /^\/import\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 61 },
				endpoint: null
			},
			{
				id: "/(admin)/judgment-rules",
				pattern: /^\/judgment-rules\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 83 },
				endpoint: null
			},
			{
				id: "/(admin)/judgment-rules/[id]",
				pattern: /^\/judgment-rules\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 84 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 92 },
				endpoint: null
			},
			{
				id: "/login/mfa",
				pattern: /^\/login\/mfa\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 93 },
				endpoint: null
			},
			{
				id: "/(admin)/monitoring",
				pattern: /^\/monitoring\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 86 },
				endpoint: null
			},
			{
				id: "/(admin)/monitor",
				pattern: /^\/monitor\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 79 },
				endpoint: null
			},
			{
				id: "/(admin)/notifications",
				pattern: /^\/notifications\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 34 },
				endpoint: null
			},
			{
				id: "/(admin)/roles",
				pattern: /^\/roles\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 39 },
				endpoint: null
			},
			{
				id: "/(admin)/security-alerts",
				pattern: /^\/security-alerts\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 76 },
				endpoint: null
			},
			{
				id: "/(admin)/sessions",
				pattern: /^\/sessions\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 58 },
				endpoint: null
			},
			{
				id: "/(admin)/settings",
				pattern: /^\/settings\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 40 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/archive",
				pattern: /^\/settings\/archive\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 54 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/automated-sending",
				pattern: /^\/settings\/automated-sending\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 52 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/cli",
				pattern: /^\/settings\/cli\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 57 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/csp-violations",
				pattern: /^\/settings\/csp-violations\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 56 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/db-migrate",
				pattern: /^\/settings\/db-migrate\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 47 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/db-tools",
				pattern: /^\/settings\/db-tools\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 46 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/error-monitoring",
				pattern: /^\/settings\/error-monitoring\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 49 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/health",
				pattern: /^\/settings\/health\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 45 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/log-aggregation",
				pattern: /^\/settings\/log-aggregation\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 50 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/mfa",
				pattern: /^\/settings\/mfa\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 41 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/oauth-providers",
				pattern: /^\/settings\/oauth-providers\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 53 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/password-policy",
				pattern: /^\/settings\/password-policy\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 42 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/rate-limit",
				pattern: /^\/settings\/rate-limit\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 43 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/scheduled-exports",
				pattern: /^\/settings\/scheduled-exports\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 48 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/scheduled-jobs",
				pattern: /^\/settings\/scheduled-jobs\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 55 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/usage",
				pattern: /^\/settings\/usage\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 44 },
				endpoint: null
			},
			{
				id: "/(admin)/settings/web-vitals",
				pattern: /^\/settings\/web-vitals\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 51 },
				endpoint: null
			},
			{
				id: "/(admin)/sql",
				pattern: /^\/sql\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 60 },
				endpoint: null
			},
			{
				id: "/(admin)/tables",
				pattern: /^\/tables\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 37 },
				endpoint: null
			},
			{
				id: "/(admin)/teams",
				pattern: /^\/teams\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 81 },
				endpoint: null
			},
			{
				id: "/(admin)/teams/[id]",
				pattern: /^\/teams\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 82 },
				endpoint: null
			},
			{
				id: "/(admin)/templates",
				pattern: /^\/templates\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 65 },
				endpoint: null
			},
			{
				id: "/(admin)/users",
				pattern: /^\/users\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 35 },
				endpoint: null
			},
			{
				id: "/(admin)/workspaces",
				pattern: /^\/workspaces\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 77 },
				endpoint: null
			},
			{
				id: "/(admin)/workspaces/[id]/reports",
				pattern: /^\/workspaces\/([^/]+?)\/reports\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 78 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

const prerendered = new Set([]);

const base = "";

export { base, manifest, prerendered };
//# sourceMappingURL=manifest.js.map
