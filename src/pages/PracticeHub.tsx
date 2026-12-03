import { Link } from 'react-router-dom'
import SkillGrid from '../components/SkillGrid'
import { btn, Icon, PageHeader } from '../components/ui'
import { levelInfo } from '../lib/level'

/** Practicar: todas las destrezas del examen y la base en una sola página. */
export default function PracticeHub() {
  return (
    <div>
      <PageHeader
        title="Practicar"
        lead={`Todas las partes del ${levelInfo().exam} y los temas de gramática y vocabulario. Cada ejercicio se corrige al momento y explica cada respuesta.`}
        aside={
          <Link to="/practica" className={btn('secondary')}>
            <Icon name="target" className="w-[1.1rem] h-[1.1rem]" />
            Práctica a medida
          </Link>
        }
      />
      <SkillGrid />
    </div>
  )
}
