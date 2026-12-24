# Security

The skill is text plus nine scripts that run on the user's machine, with the user's permissions. They write only in the game folder or where you point them. Two of them use the network: `buscar.mjs` asks Sketchfab, Poly Haven and ambientCG, and `fotos.mjs` opens the address you give it.

If you find a way to make a script write outside its folder, run something it should not, or leak a file, open an [issue](https://github.com/roqueribeiro/criar-jogos/issues) saying only that you have a security report, without the details, and a maintainer will open a private channel.

`pacote.mjs` is not a security mechanism. The key travels with the game, so whoever studies the code can open the package. That is documented and is not a vulnerability.
