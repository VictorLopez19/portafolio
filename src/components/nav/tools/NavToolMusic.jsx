import React from 'react'
import {useMusic} from "/src/providers/MusicProvider.jsx"
import {useLanguage} from "/src/providers/LanguageProvider.jsx"
import OptionPickerButton from "/src/components/buttons/OptionPickerButton.jsx"

function NavToolMusic() {
    const music = useMusic()
    const language = useLanguage()

    const options = [
        {
            id: "music_on",
            faIcon: "fa-solid fa-volume-high",
            label: language.getString("pause_music")
        },

        {
            id: "music_off",
            faIcon: "fa-solid fa-volume-xmark",
            label: language.getString("play_music")
        }
    ]

    const selectedOptionId = music.isPlaying ?
        "music_on" :
        "music_off"

    const tooltipLabel = language.getString(music.isPlaying ? "pause_music" : "play_music")

    return (
        <>
            {music.musicEnabled && (
                <OptionPickerButton mode={OptionPickerButton.Modes.MODE_BUTTON}
                                    options={options}
                                    selectedOptionId={selectedOptionId}
                                    onOptionSelected={music.toggle}
                                    tooltipLabel={tooltipLabel}/>
            )}
        </>
    )
}

export default NavToolMusic
