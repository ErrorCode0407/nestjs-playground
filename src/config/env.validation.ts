import Joi from "joi"

export default Joi.object({
  NODE_ENV: Joi.string()
    .valid('development.local', 'test.local', 'production')
    .default('development.local'),
  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().default(5432),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().required(),
  SECRET_KEY: Joi.string().required()
})