'use client'
import { editarAutorAPI } from "@/lib/actions";
import { useState } from "react";


function AutorEditarAPI({ autor }) {
    const [visible, setVisible] = useState(false)

    /*const [nobel, setNobel] = useState(autor.premio_nobel);
    console.log(autor.nombre, nobel)*/

    return (
        <>
            {visible &&
                <form className='my-10 grid grid-cols-[150px_auto] gap-4'>
                    <input type="hidden" name='id' defaultValue={autor.id} />

                    <label htmlFor='nombre'>Nombre</label>
                    <input
                        required
                        id='nombre'
                        name='nombre'
                        defaultValue={autor.nombre}
                        className='p-1 border border-slate-200 focus:outline-blue-300 text-lg'
                    />

                    <label htmlFor='lugar_nacimiento'>Lugar nacimiento</label>
                    <input
                        required
                        id='lugar_nacimiento'
                        name='lugar_nacimiento'
                        defaultValue={autor.lugar_nacimiento}
                        className='p-1 border border-slate-200 focus:outline-blue-300 text-lg'
                    />

                    <label htmlFor='premio_nobel'>Premio nobel</label>
                    <select
                        required
                        id='premio_nobel'
                        name='premio_nobel'
                        key={autor.premio_nobel}
                        defaultValue={autor.premio_nobel}
                        className='p-1 border border-slate-200 focus:outline-blue-300 text-lg'
                    >
                        <option value={1}>Sí</option>
                        <option value={0}>No</option>
                    </select>

                    <div className='col-span-2 grid gap-2'>
                        <button formAction={editarAutorAPI} className='bg-green-600 text-white px-4 py-2 rounded-xl'>
                            Actualizar autor
                        </button>
                    </div>
                </form>
            }
            <span onClick={() => setVisible(!visible)}>
                {visible ? "✖" : "📝"}
            </span>
        </>
    );
}

export default AutorEditarAPI;