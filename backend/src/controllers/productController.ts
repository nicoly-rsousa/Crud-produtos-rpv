import { Request, Response } from 'express'
import { db } from '../database/connection'

// GET
export const getProducts = async (req: Request, res: Response) => {
    const { q } = req.query

    let query = db('produtos').select('*')

    if (q) {
        query = query.whereILike('nome', `%${q}%`)
    }

    const produtos = await query

    return res.status(200).json(produtos)
}

// GET 
export const getProductById = async (req: Request, res: Response) => {
    const { id } = req.params

    const produto = await db('produtos').where({ id }).first()

    if (!produto) {
        return res.status(404).json({ message: 'Produto não encontrado.' })
    }

    return res.status(200).json(produto)
}

// POST 
export const createProduct = async (req: Request, res: Response) => {
    const { nome, descricao, preco, quantidade } = req.body

    const [id] = await db('produtos').insert({
        nome,
        descricao,
        preco,
        quantidade
    })

    const produtoCriado = await db('produtos').where({ id }).first()

    return res.status(201).json(produtoCriado)
}

// PUT 
export const updateProduct = async (req: Request, res: Response) => {
    const { id } = req.params
    const { nome, descricao, preco, quantidade } = req.body

    const produto = await db('produtos').where({ id }).first()

    if (!produto) {
        return res.status(404).json({ message: 'Produto não encontrado.' })
    }

    await db('produtos').where({ id }).update({
        nome,
        descricao,
        preco,
        quantidade
    })

    const produtoAtualizado = await db('produtos').where({ id }).first()

    return res.status(200).json(produtoAtualizado)
}

// DELETE
export const deleteProduct = async (req: Request, res: Response) => {
    const { id } = req.params

    const produto = await db('produtos').where({ id }).first()

    if (!produto) {
        return res.status(404).json({ message: 'Produto não encontrado.' })
    }

    await db('produtos').where({ id }).del()

    return res.status(200).json({ message: 'Produto removido com sucesso.' })
}
