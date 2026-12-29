// src/features/auth/i18n/locales/es/profile.ts

export default {
    title: 'Configuración del perfil',
    subtitle: 'Gestiona la configuración y las preferencias de tu cuenta',
    tabs: {
        info: 'Información personal',
        avatar: 'Foto de perfil',
        password: 'Contraseña'
    },
    fields: {
        username: 'Nombre de usuario',
        email: 'Correo electrónico',
        language: 'Idioma preferido'
    },
    placeholders: {
        username: 'Introduce tu nombre de usuario',
        email: 'Introduce tu correo electrónico',
        language: 'Selecciona tu idioma preferido'
    },
    descriptions: {
        username: 'Tu nombre de usuario será visible para los demás usuarios',
        email: 'Nunca compartiremos tu correo electrónico con terceros',
        language: 'Elige el idioma de la interfaz'
    },
    validation: {
        required: 'Este campo es obligatorio',
        usernameLength: 'El nombre de usuario debe tener al menos 3 caracteres',
        usernameMax: 'El nombre de usuario debe tener como máximo 20 caracteres',
        usernameFormat: 'El nombre de usuario solo puede contener letras, números y guiones bajos',
        emailFormat: 'Introduce un correo electrónico válido',
        passwordLength: 'La contraseña debe tener al menos 8 caracteres'
    },
    buttons: {
        save: 'Guardar cambios',
        saving: 'Guardando...',
        cancel: 'Cancelar'
    },
    password: {
        fields: {
            current: 'Contraseña actual',
            new: 'Nueva contraseña',
            confirm: 'Confirmar nueva contraseña'
        },
        placeholders: {
            current: 'Introduce tu contraseña actual',
            new: 'Introduce tu nueva contraseña',
            confirm: 'Confirma tu nueva contraseña'
        },
        descriptions: {
            requirements: 'La contraseña debe tener al menos 8 caracteres, con letras y números'
        },
        validation: {
            currentRequired: 'La contraseña actual es obligatoria',
            newLength: 'La nueva contraseña debe tener al menos 8 caracteres',
            newLetters: 'La nueva contraseña debe contener al menos una letra',
            newNumbers: 'La nueva contraseña debe contener al menos un número',
            passwordMatch: 'Las contraseñas no coinciden'
        },
        buttons: {
            change: 'Cambiar contraseña',
            changing: 'Cambiando contraseña...'
        },
        success: {
            title: 'Contraseña cambiada',
            changed: 'Tu contraseña se ha cambiado correctamente'
        },
        error: {
            title: 'Error',
            changeFailed: 'No se pudo cambiar la contraseña. Comprueba tu contraseña actual e inténtalo de nuevo.',
            validationFailed: 'Error de validación de la contraseña'
        }
    },
    avatar: {
        currentAvatar: 'Foto de perfil actual',
        description: 'Se mostrará en tu perfil y en tus comentarios',
        sizeInfo: 'El avatar se redimensionará a 100x100 píxeles',
        dragDrop: 'Arrastra y suelta una imagen aquí, o haz clic para buscarla',
        fileTypes: 'PNG, JPG o GIF de hasta 2 MB',
        browse: 'Buscar archivos',
        selectFile: 'Seleccionar un archivo',
        upload: 'Subir foto',
        uploading: 'Subiendo...',
        success: {
            title: 'Éxito',
            uploaded: 'Tu foto de perfil se ha actualizado'
        },
        error: {
            title: 'Error',
            invalidType: 'Tipo de archivo no válido. Sube un PNG, JPG o GIF',
            tooLarge: 'El archivo es demasiado grande. El tamaño máximo es de 2 MB',
            uploadFailed: 'No se pudo subir la foto de perfil'
        }
    },
    authentication: {
        title: 'Estado de autenticación'
    },
    success: {
        title: 'Éxito',
        updated: 'Tu perfil se ha actualizado'
    },
    error: {
        title: 'Error',
        loadFailed: 'No se pudieron cargar los datos del perfil',
        updateFailed: 'No se pudo actualizar el perfil',
        validationFailed: 'Error de validación del perfil'
    }
}
