export default function ViewSwitch({ view, onChange }) {
  return <div className="view-switch" role="group" aria-label="Portfolio view" data-view={view}>
    <button type="button" aria-pressed={view === 'personal'} onClick={() => onChange('personal')}>Personal</button>
    <button type="button" aria-pressed={view === 'professional'} onClick={() => onChange('professional')}>Professional</button>
  </div>
}
