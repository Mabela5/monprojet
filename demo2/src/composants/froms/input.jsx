/**
 * 
 * @param {chaine de caractere} placeholder
 * @param {chaine de caractere} value
 * @returns 
 */

export function Input({placeholder,value,onChange}){

    return <div>
        <input type="text" 
            className="from-control"
            value={value} 
            placeholder={placeholder} 
            onChange={(e)=>(onChange(e.target.value))}
        />
    </div>


} 