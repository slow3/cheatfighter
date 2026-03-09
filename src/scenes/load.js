var loadscene = new Phaser.Class({
	Extends: Phaser.Scene,
	initialize:
		function loadscene() {
        Phaser.Scene.call(this, { key: 'loadscene', active: false });
    },
    configs: [],
	preload: function () {
        var basepath = '/cheatfighter'
        var charpath = basepath + "/assets/char/"
        this.load.multiatlas('ryu', charpath + 'ryu/ryu.json', charpath + 'ryu');
        this.load.multiatlas('ken', charpath + 'ken/ken.json', charpath + 'ken');
        this.load.script('p1-config', basepath + '/config/char/ryu.js');
        this.load.script('p2-config', basepath + '/config/char/ken.js');
        this.load.script('fx-config', basepath + '/config/effects/effect.js');
        this.load.image('base', basepath + '/assets/stages/ground.png');
        this.load.image('white_spark', basepath + '/assets/particles/white.png');

        var fxpath = basepath + "/assets/effects/"
        var fx = ['dizzies', 'fire_ice_shock', 'fireballs','ground','hitsparks','misc','shadow','superart']
        for (var i = 0; i < fx.length; i++) {
            this.load.multiatlas(fx[i], fxpath + fx[i] + '/' + fx[i] + '.json', fxpath + fx[i] )
        }
    },
    create: function(){
        var random = Phaser.Math.Between(1, 2)
        if (random == 1){
            this.configs.push(ryu); ryu.id = 'p1'
            this.configs.push(ken); ken.id = 'p2'
        }else{
            this.configs.push(ryu); ryu.id = 'p2'
            this.configs.push(ken); ken.id = 'p1'
        }
        this.configs.push(effects)
        var data = {result: {round: 1, p1wins: 0, p2wins: 0}}
        this.scene.start('mainscene');
        this.scene.start('hudscene', data);
    }
});

export default loadscene;