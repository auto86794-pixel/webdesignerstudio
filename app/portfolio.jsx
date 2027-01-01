'use client';

import { useRef, useState } from 'react';
import { filters, filterProjects } from '../lib/portfolio.mjs';

export default function Portfolio() {
  const [filter,setFilter] = useState('all');
  const [selected,setSelected] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  function openProject(project,event) {
    triggerRef.current = event.currentTarget;
    setSelected(project);
    dialogRef.current?.showModal();
  }
  function closeProject() {
    dialogRef.current?.close();
  }
  function onClose() {
    triggerRef.current?.focus();
    setSelected(null);
  }

  return (
    <section className="section portfolio" id="referenciak" aria-labelledby="portfolio-heading">
      <div className="wrap">
        <div className="portfolio-top">
          <div className="section-heading">
            <span className="eyebrow">Munkáink / referenciák</span>
            <h2 id="portfolio-heading">Az ötletek mögött valódi megoldások.</h2>
            <p>Nézze meg valódi projektjeinket: három különböző terület, három egyedi digitális megoldás.</p>
          </div>
          <div className="portfolio-badge">Élő weboldalak</div>
        </div>
        <div className="portfolio-filters" role="group" aria-label="Projektkategóriák">
          {filters.map(item=><button key={item.id} type="button" aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}
        </div>
        <div className="portfolio-grid" aria-live="polite">
          {filterProjects(filter).map(project=>(
            <article key={project.id} className="project-card">
              <button type="button" className="work-visual work-real" onClick={e=>openProject(project,e)} aria-label={project.name+' borítóképének nagyítása'}>
                <img src={project.image} alt={project.imageAlt} width={project.width} height={project.height} loading="lazy" decoding="async" />
              </button>
              <div className="project-info">
                <div className="project-meta">{project.type} <span>·</span> {project.status}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
                <button className="btn secondary" type="button" onClick={e=>openProject(project,e)}>Projektbemutató</button>
                <a className="project-case-link" href={'/referenciak/' + project.id}>Esettanulmány: {project.name} <span aria-hidden="true">→</span></a>
                <a className="project-live-link" href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel}</a>
              </div>
            </article>
          ))}
        </div>
        <div className="portfolio-cta"><div><strong>Az Ön projektje lehet a következő.</strong><p>Beszéljük át, milyen digitális megoldásra van szüksége.</p></div><div className="portfolio-cta-actions"><a className="btn secondary" href="/referenciak">Részletes referenciák</a><a className="btn" href="#kapcsolat">Ajánlatot kérek</a></div></div>
        <dialog ref={dialogRef} className="portfolio-dialog" aria-labelledby="project-dialog-title" onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)closeProject();}}>
          <div className="dialog-inner">
            <div className="dialog-top">
              <h2 id="project-dialog-title">{selected?.name || 'Projektbemutató'}</h2>
              <button className="dialog-close" type="button" aria-label="Bezárás" onClick={closeProject}>×</button>
            </div>
            {selected && <>
              <div className="dialog-visual"><img src={selected.image} alt={selected.imageAlt} width={selected.width} height={selected.height}/></div>
              <div className="dialog-detail"><p>{selected.detail}</p><ul>{selected.features.map(feature=><li key={feature}>{feature}</li>)}</ul><div className="case-actions"><a className="btn secondary" href={'/referenciak/' + selected.id}>Részletes esettanulmány</a><a className="btn" href={selected.url} target="_blank" rel="noopener noreferrer">Élő weboldal megnyitása</a></div></div>
              <p className="dialog-note">Valódi képernyőkép a nyilvános kezdőlapról. Az aktuális felület az élő weboldalon megtekinthető.</p>
            </>}
          </div>
        </dialog>
      </div>
    </section>
  );
}
