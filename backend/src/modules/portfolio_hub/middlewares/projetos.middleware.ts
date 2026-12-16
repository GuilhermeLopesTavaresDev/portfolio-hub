import { createProjetoSchema, projetoSlugParamSchema } from '../schemas/projetos.schema';
import { validateSchema } from './validate.middleware';

export const validateProjetoSlug = validateSchema(projetoSlugParamSchema, 'params');
export const validateCreateProjeto = validateSchema(createProjetoSchema, 'body');
