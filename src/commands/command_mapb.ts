import { State } from "../state.js";

export async function commandMapb(state: State) {
    if (!state.prevUrl) {
        console.log("you're on the first page");
    } else {
        const locations = await state.pokeApi.fetchLocations(state.prevUrl);
        state.nextUrl = locations.next;
        state.prevUrl = locations.previous;
        for (const loc of locations.results) {
            console.log(loc.name);
        }
    }
}