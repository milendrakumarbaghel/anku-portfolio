// An educational, conceptual Laravel request lifecycle. It does not describe any employer's
// proprietary architecture. Every payload is fictional and every response is simulated locally.

export const architectureNodes = [
  {
    id: 'client',
    name: 'Client Application',
    short: 'Client',
    kind: 'client',
    responsibility: 'Web or mobile app that sends HTTP requests and renders the JSON response.',
    position: [-6, 0],
  },
  {
    id: 'api',
    name: 'REST API Layer',
    short: 'REST API',
    kind: 'gateway',
    responsibility:
      'Routes the request, applies middleware such as authentication and rate limiting, and validates input.',
    position: [-3.6, 0],
  },
  {
    id: 'controller',
    name: 'Laravel Controllers',
    short: 'Controller',
    kind: 'module',
    responsibility: 'Receives the validated request and delegates work to the service layer.',
    position: [-1.2, 0],
  },
  {
    id: 'service',
    name: 'Service Layer',
    short: 'Service',
    kind: 'module',
    responsibility: 'Coordinates repositories, integrations and transactions for a use case.',
    position: [1.2, 0],
  },
  {
    id: 'logic',
    name: 'Business Logic',
    short: 'Logic',
    kind: 'core',
    responsibility: 'Applies domain rules such as eligibility, pricing, promotions and settlement.',
    position: [3.6, 0],
  },
  {
    id: 'database',
    name: 'MySQL Database',
    short: 'MySQL',
    kind: 'database',
    responsibility: 'Persists and returns records inside transactions, using indexed queries.',
    position: [6, 0],
  },
  {
    id: 'third-party',
    name: 'Third-party API',
    short: 'Third-party',
    kind: 'external',
    responsibility: 'An external service, such as a document parser, called over HTTPS.',
    position: [1.2, -2.8],
  },
  {
    id: 'payment',
    name: 'Payment Gateway',
    short: 'Payments',
    kind: 'payment',
    responsibility: 'An external processor that authorizes payments and confirms their status.',
    position: [3.6, 2.8],
  },
]

export const architectureEdges = [
  ['client', 'api'],
  ['api', 'controller'],
  ['controller', 'service'],
  ['service', 'logic'],
  ['logic', 'database'],
  ['service', 'database'],
  ['service', 'third-party'],
  ['logic', 'payment'],
]

// Bends that keep a connection from passing through another component. Keys are sorted node ids.
export const edgeWaypoints = {
  'database|service': [3.6, -1.45],
}

const json = (value) => JSON.stringify(value, null, 2)

export const scenarios = [
  {
    id: 'fetch',
    label: 'Fetch Data',
    description: 'Read a list of fictional upcoming matches.',
    steps: [
      {
        node: 'client',
        title: 'Request sent',
        code: 'GET /api/v1/matches?sport=demo\nAccept: application/json',
      },
      {
        node: 'api',
        title: 'Route matched and validated',
        code: "Route::get('/matches', [MatchController::class, 'index'])\n    ->middleware('auth:sanctum');",
      },
      {
        node: 'controller',
        title: 'Controller delegates',
        code: 'return MatchResource::collection(\n    $this->matches->upcoming($request->sport)\n);',
      },
      {
        node: 'service',
        title: 'Service builds the query',
        code: "Match::query()\n    ->where('sport', $sport)\n    ->where('starts_at', '>', now())\n    ->limit(20)->get();",
      },
      {
        node: 'database',
        title: 'Indexed lookup',
        code: 'SELECT id, home, away, starts_at\nFROM matches\nWHERE sport = ? AND starts_at > ?\nLIMIT 20;',
      },
      {
        node: 'api',
        title: 'Resource serialized',
        code: 'HTTP/1.1 200 OK\nContent-Type: application/json',
      },
      {
        node: 'client',
        title: 'Response rendered',
        code: json({ data: [{ id: 'demo-101', home: 'Team A', away: 'Team B' }], simulated: true }),
      },
    ],
  },
  {
    id: 'process',
    label: 'Process Request',
    description: 'Create a fictional entry that passes validation and business rules.',
    steps: [
      {
        node: 'client',
        title: 'Payload submitted',
        code: 'POST /api/v1/entries\n' + json({ contest_id: 'demo-7', picks: [12, 48, 77] }),
      },
      {
        node: 'api',
        title: 'Form request validates input',
        code: "'contest_id' => ['required', 'exists:contests,id'],\n'picks'      => ['required', 'array', 'size:3'],",
      },
      {
        node: 'controller',
        title: 'Controller delegates',
        code: 'return new EntryResource(\n    $this->entries->create($request->validated())\n);',
      },
      {
        node: 'service',
        title: 'Transaction opened',
        code: 'DB::transaction(fn () =>\n    $this->rules->assertEligible($user, $contest)\n);',
      },
      {
        node: 'logic',
        title: 'Business rules applied',
        code: '// Fictional rules\nentry window open      ✓\npick limit respected   ✓\nbalance sufficient     ✓',
      },
      {
        node: 'database',
        title: 'Entry persisted',
        code: 'INSERT INTO entries (user_id, contest_id, status)\nVALUES (?, ?, "confirmed");',
      },
      {
        node: 'client',
        title: 'Created response',
        code:
          'HTTP/1.1 201 Created\n' +
          json({ entry_id: 'demo-1042', status: 'confirmed', simulated: true }),
      },
    ],
  },
  {
    id: 'query',
    label: 'Database Query',
    description: 'Aggregate a fictional report directly from the database.',
    steps: [
      {
        node: 'client',
        title: 'Report requested',
        code: 'GET /api/v1/reports/daily?date=2026-01-15',
      },
      {
        node: 'api',
        title: 'Authorized and validated',
        code: "->middleware(['auth:sanctum', 'can:view-reports'])",
      },
      {
        node: 'controller',
        title: 'Controller delegates',
        code: 'return $this->reports->daily($request->date);',
      },
      {
        node: 'service',
        title: 'Aggregate query prepared',
        code: "Entry::selectRaw('status, COUNT(*) AS total')\n    ->whereDate('created_at', $date)\n    ->groupBy('status')->get();",
      },
      {
        node: 'database',
        title: 'Grouped on an index',
        code: 'SELECT status, COUNT(*) AS total\nFROM entries\nWHERE created_at >= ? AND created_at < ?\nGROUP BY status;',
      },
      {
        node: 'client',
        title: 'Report returned',
        code: json({ date: '2026-01-15', confirmed: 128, pending: 9, simulated: true }),
      },
    ],
  },
  {
    id: 'integration',
    label: 'Third-party Integration',
    description: 'Send a fictional document to an external parsing service.',
    steps: [
      {
        node: 'client',
        title: 'Archive uploaded',
        code: 'POST /api/v1/imports\nContent-Type: multipart/form-data\nfile: demo-batch.zip',
      },
      {
        node: 'api',
        title: 'File validated',
        code: "'file' => ['required', 'file', 'mimes:zip', 'max:20480']",
      },
      {
        node: 'controller',
        title: 'Import started',
        code: 'return $this->imports->start($request->file("file"));',
      },
      {
        node: 'service',
        title: 'Documents extracted',
        code: '$zip->extractTo($workdir);\n// demo-1.pdf, demo-2.pdf',
      },
      {
        node: 'third-party',
        title: 'External parser called',
        code: "Http::withToken(config('services.parser.key'))\n    ->attach('document', $pdf)\n    ->post($parserUrl);",
      },
      {
        node: 'service',
        title: 'Fields mapped',
        code: json({ name: 'Demo Candidate', skills: ['PHP', 'Laravel'], simulated: true }),
      },
      {
        node: 'database',
        title: 'Records stored',
        code: 'INSERT INTO candidates (tenant_id, name, skills)\nVALUES (?, ?, ?);',
      },
      {
        node: 'client',
        title: 'Import summary',
        code: 'HTTP/1.1 202 Accepted\n' + json({ imported: 2, failed: 0, simulated: true }),
      },
    ],
  },
  {
    id: 'payment',
    label: 'Payment Workflow',
    description: 'Authorize a fictional deposit through a sandbox-style gateway.',
    steps: [
      {
        node: 'client',
        title: 'Deposit requested',
        code:
          'POST /api/v1/payments\n' + json({ amount: 2500, currency: 'USD', method: 'demo_card' }),
      },
      {
        node: 'api',
        title: 'Validated and idempotent',
        code: "'amount' => ['required', 'integer', 'min:100'],\nIdempotency-Key: demo-6f1c",
      },
      {
        node: 'controller',
        title: 'Controller delegates',
        code: 'return $this->payments->deposit($user, $request->validated());',
      },
      {
        node: 'service',
        title: 'Pending record created',
        code: "Payment::create([...$data, 'status' => 'pending']);",
      },
      {
        node: 'logic',
        title: 'Limits checked',
        code: '// Fictional rules\namount within limit   ✓\naccount verified      ✓',
      },
      {
        node: 'payment',
        title: 'Gateway authorizes',
        code: json({ reference: 'demo_pay_0001', status: 'authorized', simulated: true }),
      },
      {
        node: 'logic',
        title: 'Settlement applied',
        code: '$wallet->credit($payment->amount);\n$payment->markSucceeded();',
      },
      {
        node: 'database',
        title: 'Ledger committed',
        code: 'UPDATE payments SET status = "succeeded" WHERE id = ?;\nINSERT INTO wallet_ledger (...) VALUES (...);',
      },
      {
        node: 'client',
        title: 'Confirmation',
        code: 'HTTP/1.1 200 OK\n' + json({ status: 'succeeded', balance: 'demo', simulated: true }),
      },
    ],
  },
]

export const nodeById = Object.fromEntries(architectureNodes.map((node) => [node.id, node]))
