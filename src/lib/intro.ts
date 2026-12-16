import { createContext, useContext } from 'react'

export const IntroCtx = createContext(true)
/** False while the GG intro is still on screen, so heroes can hold their entrance. */
export const useIntroDone = () => useContext(IntroCtx)
