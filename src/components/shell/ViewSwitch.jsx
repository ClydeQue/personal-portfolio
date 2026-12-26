const views = [['personal', 'Personal'], ['professional', 'Professional']]

export default function ViewSwitch({ view, onChange }) {
  return <div className="view-switch" role="group" aria-label="Portfolio view" data-view-choice={view}>
    {views.map(([id, label]) => <button type="button" key={id} aria-pressed={view === id} onClick={(event) => onChange(id, event.currentTarget)}>{label}</button>)}
  </div>
}
