function validarSession(req, res, next){
   if(!req.session.email || !req.session.nome){
        return res.json({
            ok: false,
            msg: "Usuario não logado"
        })
   }
   next()
}

module.exports = validarSession