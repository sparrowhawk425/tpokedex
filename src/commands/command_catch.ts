import { State } from "../state.js";

export async function commandCatch(state: State, ...args: string[]) {
    
    if (args.length < 1) {
        console.log("Expected pokemon name as command parameter");
        return;
    }
    const name = args[0];
    try {
        const pokemon = await state.pokeApi.fetchPokemon(name);
        const chance = Math.random();
        console.log(`Throwing a Pokeball at ${name}...`);
        if (chance * 200 > pokemon.base_experience) {
            console.log(`${name} was caught!`);
            state.pokedex[name] = pokemon;
        } else {
            console.log(`${name} escaped!`);
        }
    } catch(err) {
        console.log(`Could not find Pokemon named ${name}`);
    }
}