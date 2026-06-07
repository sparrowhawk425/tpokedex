import { State } from "../state.js";

export async function commandExplore(state: State, ...args: string[]) {
    if (args.length < 1) {
        console.log("Expected area name as command parameter");
        return;
    }
    const locationName = args[0];
    try {
        const location = await state.pokeApi.fetchLocation(locationName);
        console.log(`Exploring ${locationName}...`);
        console.log("Found Pokemon:");
        for (const encounter of location.pokemon_encounters) {
            console.log(` - ${encounter.pokemon.name}`);
        }
    } catch(err) {
        console.log(`Could not find location ${locationName}`);
    }
}