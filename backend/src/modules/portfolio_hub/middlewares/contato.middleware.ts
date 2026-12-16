import { createContatoSchema } from '../schemas/contato.schema';
import { validateSchema } from './validate.middleware';

export const validateCreateContato = validateSchema(createContatoSchema, 'body');
