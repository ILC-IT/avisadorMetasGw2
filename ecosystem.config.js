module.exports = {
    apps: [{
        name: 'gw2-metas-notifier',
        script: './server.js',
        watch: true,
        ignore_watch: [
            'seleccion.json',
            'node_modules'
        ]
    }]
};