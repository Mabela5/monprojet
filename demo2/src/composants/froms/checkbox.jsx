


export function Checkbox ({checked, onChange ,label,id}){
    return<div className="form-check">
        <input type="checkbox" 
            id={id}
            className="form-check-input"
            checked={checked}
            onChange={(e)=>(onChange(e.target.checked))}
            // il prends en parametre un evenement puis attrvers cette evenement va renvoyer une valeur
        />
        {/* htmlfor permet de connecter id de "input" a celui du label */}
        <label htmlFor={id} className="form-check-label">{label}</label>
    </div>

}