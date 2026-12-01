/**
 * @description Este proveedor maneja la música de fondo del sitio: reproduce un audio en bucle
 * y expone funciones para reproducir, pausar y alternar. La configuración está en settings.json > musicSettings.
 */

import React, {createContext, useContext, useEffect, useRef, useState} from 'react'
import {useUtils} from "/src/hooks/utils.js"

const FADE_DURATION_MS = 600
const FADE_STEP_MS = 40

const MusicContext = createContext()

function MusicProvider({ children, musicSettings }) {
    const utils = useUtils()

    const audioRef = useRef(null)
    const fadeIntervalRef = useRef(null)
    const wantsToPlayRef = useRef(false)
    const manualControlRef = useRef(false)

    const [isPlaying, setIsPlaying] = useState(false)

    const audioUrl = musicSettings?.audioUrl || ""
    const musicEnabled = !!(musicSettings?.enabled && audioUrl)
    const autoplayOnFirstInteraction = !!musicSettings?.autoplayOnFirstInteraction
    const targetVolume = Math.min(Math.max(Number(musicSettings?.volume ?? 0.3), 0), 1)

    /** @constructs **/
    useEffect(() => {
        if(!musicEnabled)
            return

        const audio = new Audio(utils.file.resolvePath(audioUrl))
        audio.loop = true
        audio.volume = 0
        audio.preload = "none"
        audioRef.current = audio
        wantsToPlayRef.current = false
        setIsPlaying(false)

        const _onError = () => {
            utils.log.warn("MusicProvider", "Couldn't load background music from URL: " + audioUrl)
            wantsToPlayRef.current = false
            setIsPlaying(false)
        }

        // Se pausa al cambiar de pestaña y se retoma al volver, si el usuario la tenía activada.
        const _onVisibilityChange = () => {
            if(document.hidden)
                audio.pause()
            else if(wantsToPlayRef.current)
                audio.play().catch(() => {})
        }

        // Los navegadores bloquean el audio hasta que hay una interacción del usuario.
        const _onFirstInteraction = () => {
            _removeFirstInteractionListeners()

            if(autoplayOnFirstInteraction && !manualControlRef.current)
                play()
        }

        const _removeFirstInteractionListeners = () => {
            window.removeEventListener("click", _onFirstInteraction)
            window.removeEventListener("keydown", _onFirstInteraction)
        }

        audio.addEventListener("error", _onError)
        document.addEventListener("visibilitychange", _onVisibilityChange)

        if(autoplayOnFirstInteraction) {
            window.addEventListener("click", _onFirstInteraction)
            window.addEventListener("keydown", _onFirstInteraction)
        }

        return () => {
            _removeFirstInteractionListeners()
            document.removeEventListener("visibilitychange", _onVisibilityChange)
            audio.removeEventListener("error", _onError)
            clearInterval(fadeIntervalRef.current)
            audio.pause()
            audioRef.current = null
            wantsToPlayRef.current = false
        }
    }, [musicEnabled, audioUrl])

    const _fadeTo = (volume, onDone) => {
        const audio = audioRef.current
        if(!audio)
            return

        clearInterval(fadeIntervalRef.current)

        const steps = Math.max(1, Math.round(FADE_DURATION_MS / FADE_STEP_MS))
        const delta = (volume - audio.volume) / steps
        let count = 0

        fadeIntervalRef.current = setInterval(() => {
            count++
            audio.volume = Math.min(1, Math.max(0, audio.volume + delta))

            if(count >= steps) {
                audio.volume = volume
                clearInterval(fadeIntervalRef.current)
                onDone?.()
            }
        }, FADE_STEP_MS)
    }

    const play = () => {
        const audio = audioRef.current
        if(!audio)
            return

        wantsToPlayRef.current = true
        setIsPlaying(true)

        audio.play()
            .then(() => _fadeTo(targetVolume))
            .catch(() => {
                wantsToPlayRef.current = false
                setIsPlaying(false)
            })
    }

    const pause = () => {
        wantsToPlayRef.current = false
        setIsPlaying(false)
        _fadeTo(0, () => audioRef.current?.pause())
    }

    const toggle = () => {
        manualControlRef.current = true
        wantsToPlayRef.current ? pause() : play()
    }

    return (
        <MusicContext.Provider value={{ musicEnabled, isPlaying, play, pause, toggle }}>
            {children}
        </MusicContext.Provider>
    )
}

/**
 * @return {{
 *    musicEnabled: boolean,
 *    isPlaying: boolean,
 *    play: Function,
 *    pause: Function,
 *    toggle: Function,
 * }}
 */
export const useMusic = () => useContext(MusicContext)

export default MusicProvider
