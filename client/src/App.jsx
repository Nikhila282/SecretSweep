import { useEffect, useState } from 'react';
import { api } from './api.js';

export default function App() {
  const [scans, setScans] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [notice, setNotice] = useState('');

  const load = async () => setScans(await api());
  const run = async (action) => {
    try { setNotice(''); await action(); }
    catch (err) { setNotice(err.message); }
  };
  useEffect(() => { run(load); }, []);

  const scan = () => run(async () => {
    const result = await api('', 'POST', { name, content });
    setName(''); setContent('');
    await load();
    setNotice(result.findings.length ? `${result.findings.length} possible secret(s) found.` : 'No known patterns found. This does not guarantee the code is safe.');
  });
  const mark = (id, findingId, status) => run(async () => { await api(`/${id}/findings/${findingId}`, 'PATCH', { status }); await load(); });
  const remove = (id) => run(async () => { await api(`/${id}`, 'DELETE'); await load(); });

  return (
    <main>
      <h1>SecretSweep</h1>
      <p>Check code for passwords and keys before you push it.</p>
      <input placeholder="File or scan name" value={name} onChange={(e) => setName(e.target.value)} />
      <textarea className="paste" placeholder="Paste code here (use fake secrets when testing)" value={content} onChange={(e) => setContent(e.target.value)} />
      <button onClick={scan}>Scan code</button>
      {notice && <p role="status" className="notice">{notice}</p>}
      <h2>Scan history</h2>
      {scans.length === 0 && <p>No scans yet.</p>}
      {scans.map((s) => (
        <details key={s._id} className={s.findings.some((f) => f.status === 'open') ? 'open-risk' : 'solved'}>
          <summary>{s.name}: {s.findings.filter((f) => f.status === 'open').length} open of {s.findings.length}</summary>
          {s.findings.map((f) => (
            <div key={f._id}>
              <p>Line {f.line}: {f.type} ({f.severity}) <code>{f.preview}</code><br />{f.fix}</p>
              <select value={f.status} onChange={(e) => mark(s._id, f._id, e.target.value)}>
                <option>open</option><option>fixed</option><option>false positive</option>
              </select>
            </div>
          ))}
          <button onClick={() => window.confirm('Delete this scan?') && remove(s._id)}>Delete scan</button>
        </details>
      ))}
    </main>
  );
}
