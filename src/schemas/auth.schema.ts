/**
 * @openapi
 * tags:
 *   - name: Autenticação
 *     description: Endpoints relacionados ao login, registro e emissão de token
 *
 * /auth/login:
 *   post:
 *     tags:
 *       - Autenticação
 *     security: []
 *     summary: Realiza login e gera um token JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginInput'
 *     responses:
 *       200:
 *         description: Login bem-sucedido, retorna o token JWT
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       400:
 *         description: Dados inválidos (email ou senha ausentes)
 *       401:
 *         description: Usuário não encontrado ou senha inválida
 *
 * /auth/register:
 *   post:
 *     tags:
 *       - Autenticação
 *     security: []
 *     summary: Cria um novo usuário no sistema
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterInput'
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RegisterResponse'
 *       400:
 *         description: Dados obrigatórios ausentes
 *       409:
 *         description: Usuário já existe
 *
 * components:
 *   schemas:
 *     LoginInput:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           example: thor@asgard.com
 *         password:
 *           type: string
 *           example: senha123
 *
 *     LoginResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Login realizado com sucesso!
 *         token:
 *           type: string
 *           example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *         userId:
 *           type: string
 *           example: 123e4567-e89b-12d3-a456-426614174000
 *
 *     RegisterInput:
 *       type: object
 *       required:
 *         - cellphone
 *         - name
 *         - email
 *         - password
 *         - userType
 *       properties:
 *         cellphone:
 *           type: string
 *           example: "11999999999"
 *         name:
 *           type: string
 *           example: Bruce Banner
 *         email:
 *           type: string
 *           example: bruce@avengers.com
 *         password:
 *           type: string
 *           example: senha123
 *         userType:
 *           type: string
 *           enum: [ADMINISTRATOR, MAINTENANCE, CLEANING, RECEPTIONIST]
 *           example: RECEPTIONIST
 *         adminId:
 *          type: string
 *          example: dfb8534b-7ec2-4596-b927-135ed590141c
 *
 *     RegisterResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Usuário criado com sucesso!
 *         userId:
 *           type: string
 *           example: 123e4567-e89b-12d3-a456-426614174000
 */
