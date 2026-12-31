import {foto} from './foto'
import {pagina} from './pagina'
import {curso} from './curso'
import {miembro} from './miembro'
import {contacto} from './contacto'

export const schemaTypes = [foto, pagina, curso, miembro, contacto]

// Documentos que solo existen una vez (no se pueden crear ni borrar).
export const SINGLETONS = ['contacto']
