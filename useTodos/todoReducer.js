
export const todoReducer = ( initialState, action ) => {

    switch (action.type) {
        case '[TODO] Add Todo':
            return [
                ...initialState,
                action.payload
            ];
        case '[TODO] Remove Todo':
            return initialState.filter( todo => todo.id !== action.payload );

        case '[TODO] Toggle Todo':
            return initialState.map( todo => 
                // con la negacion del valo de todo.done estamos haciendo un toggle si es true que sea false y viceversa
                { return (todo.id==action.payload) ? { ...todo, done: !todo.done } : todo }
            )
            
        default:
            return initialState;
    }

}