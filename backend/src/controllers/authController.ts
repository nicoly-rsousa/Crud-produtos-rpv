import { type Request, Response } from 'express'
import jwt from 'jsonwebtoken'

const CHAVE_SECRETA = 'chave_secreta'

export const login = (req: Request, res: Response) => {

    
    const { email, password } = req.body;

  
    if( email === 'teste@usuario.com' && password === 'teste') {
        const userId = 1;

        const token = jwt.sign(
            { id: userId },
            CHAVE_SECRETA,
            { expiresIn: '1h'}
        )

        return res.json({ auth: true, token })
    }

    return res.status(401).json({ message: 'Credenciais inválidas.'})
}