// src/features/auth/i18n/locales/it/profile.ts

export default {
    title: 'Impostazioni del profilo',
    subtitle: 'Gestisci le impostazioni e le preferenze del tuo account',
    tabs: {
        info: 'Informazioni personali',
        avatar: 'Foto del profilo',
        password: 'Password'
    },
    fields: {
        username: 'Nome utente',
        email: 'Indirizzo email',
        language: 'Lingua preferita'
    },
    placeholders: {
        username: 'Inserisci il tuo nome utente',
        email: 'Inserisci il tuo indirizzo email',
        language: 'Seleziona la tua lingua preferita'
    },
    descriptions: {
        username: 'Il tuo nome utente sarà visibile agli altri utenti',
        email: 'Non condivideremo mai la tua email con terzi',
        language: 'Scegli la lingua dell\'interfaccia'
    },
    validation: {
        required: 'Questo campo è obbligatorio',
        usernameLength: 'Il nome utente deve contenere almeno 3 caratteri',
        usernameMax: 'Il nome utente deve contenere al massimo 20 caratteri',
        usernameFormat: 'Il nome utente può contenere solo lettere, numeri e trattini bassi',
        emailFormat: 'Inserisci un indirizzo email valido',
        passwordLength: 'La password deve contenere almeno 8 caratteri'
    },
    buttons: {
        save: 'Salva modifiche',
        saving: 'Salvataggio...',
        cancel: 'Annulla'
    },
    password: {
        fields: {
            current: 'Password attuale',
            new: 'Nuova password',
            confirm: 'Conferma nuova password'
        },
        placeholders: {
            current: 'Inserisci la tua password attuale',
            new: 'Inserisci la tua nuova password',
            confirm: 'Conferma la tua nuova password'
        },
        descriptions: {
            requirements: 'La password deve contenere almeno 8 caratteri, con lettere e numeri'
        },
        validation: {
            currentRequired: 'La password attuale è obbligatoria',
            newLength: 'La nuova password deve contenere almeno 8 caratteri',
            newLetters: 'La nuova password deve contenere almeno una lettera',
            newNumbers: 'La nuova password deve contenere almeno un numero',
            passwordMatch: 'Le password non corrispondono'
        },
        buttons: {
            change: 'Cambia password',
            changing: 'Modifica della password in corso...'
        },
        success: {
            title: 'Password modificata',
            changed: 'La tua password è stata modificata con successo'
        },
        error: {
            title: 'Errore',
            changeFailed: 'Impossibile modificare la password. Controlla la password attuale e riprova.',
            validationFailed: 'Convalida della password non riuscita'
        }
    },
    avatar: {
        currentAvatar: 'Foto del profilo attuale',
        description: 'Verrà mostrata sul tuo profilo e nei tuoi commenti',
        sizeInfo: 'L\'avatar verrà ridimensionato a 100x100 pixel',
        dragDrop: 'Trascina qui un\'immagine, o clicca per sfogliare',
        fileTypes: 'PNG, JPG o GIF fino a 2 MB',
        browse: 'Sfoglia file',
        selectFile: 'Seleziona un file',
        upload: 'Carica foto',
        uploading: 'Caricamento...',
        success: {
            title: 'Operazione riuscita',
            uploaded: 'La tua foto del profilo è stata aggiornata'
        },
        error: {
            title: 'Errore',
            invalidType: 'Tipo di file non valido. Carica un PNG, JPG o GIF',
            tooLarge: 'Il file è troppo grande. La dimensione massima è 2 MB',
            uploadFailed: 'Impossibile caricare la foto del profilo'
        }
    },
    authentication: {
        title: 'Stato dell\'autenticazione'
    },
    success: {
        title: 'Operazione riuscita',
        updated: 'Il tuo profilo è stato aggiornato'
    },
    error: {
        title: 'Errore',
        loadFailed: 'Impossibile caricare i dati del profilo',
        updateFailed: 'Impossibile aggiornare il profilo',
        validationFailed: 'Convalida del profilo non riuscita'
    }
}
