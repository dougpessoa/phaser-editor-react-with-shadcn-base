// You can write more code here

/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
import { EventBus } from '../EventBus';
/* END-USER-IMPORTS */

export default class MainMenu extends Phaser.Scene {

	constructor() {
		super("MainMenu");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// upKey
		const upKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.UP);

		// rightKey
		const rightKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);

		// downKey
		const downKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN);

		// leftKey
		const leftKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);

		// background
		this.add.image(512, 384, "background");

		// logo
		const logo = this.physics.add.image(512, 384, "logo");
		logo.setInteractive(new Phaser.Geom.Rectangle(0, 0, 500, 108), Phaser.Geom.Rectangle.Contains);
		logo.body.setSize(500, 108, false);

		// text
		const text = this.add.text(512, 460, "", {});
		text.setOrigin(0.5, 0.5);
		text.text = "Main Menu";
		text.setStyle({ "align": "center", "color": "#ffffff", "fontFamily": "Arial Black", "fontSize": "38px", "stroke": "#000000", "strokeThickness": 8 });

		// star
		const star = this.physics.add.image(509, 132, "star");
		star.setInteractive(new Phaser.Geom.Rectangle(0, 0, 64, 64), Phaser.Geom.Rectangle.Contains);
		star.body.pushable = false;
		star.body.immovable = true;
		star.body.setSize(64, 64, false);

		// collider
		this.physics.add.collider(logo, star, this.openDialog);

		this.logo = logo;
		this.text = text;
		this.star = star;
		this.upKey = upKey;
		this.rightKey = rightKey;
		this.downKey = downKey;
		this.leftKey = leftKey;

		this.events.emit("scene-awake");
	}

	private logo!: Phaser.Physics.Arcade.Image;
	private text!: Phaser.GameObjects.Text;
	private star!: Phaser.Physics.Arcade.Image;
	private upKey!: Phaser.Input.Keyboard.Key;
	private rightKey!: Phaser.Input.Keyboard.Key;
	private downKey!: Phaser.Input.Keyboard.Key;
	private leftKey!: Phaser.Input.Keyboard.Key;

	/* START-USER-CODE */
    logoTween: Phaser.Tweens.Tween | null;
    playerVelocity = 100;
	// Write your code here
    create ()
    {
        this.editorCreate();

        EventBus.emit('current-scene-ready', this);
    }

    update() {
        const { upKey, downKey, leftKey, rightKey } = this
        if (upKey.isDown) {
			this.logo.setVelocityY(this.playerVelocity * -1)
		} else if (downKey.isDown) {
			this.logo.setVelocityY(this.playerVelocity)
		} else {
			this.logo.setVelocityY(0)
		} 


		if (leftKey.isDown) {
			this.logo.setVelocityX(this.playerVelocity * -1)
		} else 	if (rightKey.isDown) {
			this.logo.setVelocityX(this.playerVelocity)
		} else {
			this.logo.setVelocityX(0)
		}
    }

	openDialog(logo: Phaser.GameObjects, star: Phaser.GameObjects) {
		star.disableBody()

		EventBus.emit("open-dialog")
	}

    changeScene ()
    {
        if (this.logoTween)
        {
            this.logoTween.stop();
            this.logoTween = null;
        }

        this.scene.start('Game');
    }

    moveLogo (vueCallback: ({ x, y }: { x: number, y: number }) => void)
    {
        if (this.logoTween)
        {
            if (this.logoTween.isPlaying())
            {
                this.logoTween.pause();
            }
            else
            {
                this.logoTween.play();
            }
        } 
        else
        {
            this.logoTween = this.tweens.add({
                targets: this.logo,
                x: { value: 750, duration: 3000, ease: 'Back.easeInOut' },
                y: { value: 80, duration: 1500, ease: 'Sine.easeOut' },
                yoyo: true,
                repeat: -1,
                onUpdate: () => {
                    if (vueCallback)
                    {
                        vueCallback({
                            x: Math.floor(this.logo.x),
                            y: Math.floor(this.logo.y)
                        });
                    }
                }
            });
        }
    }
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
export { MainMenu };