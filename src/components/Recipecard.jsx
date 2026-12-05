import { Link } from "react-router-dom";    

export default function RecipeCard({id, name, note, actionLabel, onAction}) {
    return(
        <li>
            <Link to={`/recipes/${id}`}>{name}</Link>
            {note && <span className="soft">{note}</span>}
            {onAction && (
             <button className="txt" onClick={onAction}>
              {actionLabel}
             </button>
         )}
        </li>
    )
}