// src/features/auth/i18n/locales/pt-br/profile.ts

export default {
    title: 'Configurações do perfil',
    subtitle: 'Gerencie as configurações e preferências da sua conta',
    tabs: {
        info: 'Informações pessoais',
        avatar: 'Foto de perfil',
        password: 'Senha'
    },
    fields: {
        username: 'Nome de usuário',
        email: 'Endereço de e-mail',
        language: 'Idioma preferido'
    },
    placeholders: {
        username: 'Digite seu nome de usuário',
        email: 'Digite seu endereço de e-mail',
        language: 'Selecione seu idioma preferido'
    },
    descriptions: {
        username: 'Seu nome de usuário ficará visível para outros usuários',
        email: 'Nunca compartilharemos seu e-mail com terceiros',
        language: 'Escolha o idioma da interface'
    },
    validation: {
        required: 'Este campo é obrigatório',
        usernameLength: 'O nome de usuário deve ter pelo menos 3 caracteres',
        usernameMax: 'O nome de usuário deve ter no máximo 20 caracteres',
        usernameFormat: 'O nome de usuário só pode conter letras, números e sublinhados',
        emailFormat: 'Digite um endereço de e-mail válido',
        passwordLength: 'A senha deve ter pelo menos 8 caracteres'
    },
    buttons: {
        save: 'Salvar alterações',
        saving: 'Salvando...',
        cancel: 'Cancelar'
    },
    password: {
        fields: {
            current: 'Senha atual',
            new: 'Nova senha',
            confirm: 'Confirmar nova senha'
        },
        placeholders: {
            current: 'Digite sua senha atual',
            new: 'Digite sua nova senha',
            confirm: 'Confirme sua nova senha'
        },
        descriptions: {
            requirements: 'A senha deve ter pelo menos 8 caracteres, com letras e números'
        },
        validation: {
            currentRequired: 'A senha atual é obrigatória',
            newLength: 'A nova senha deve ter pelo menos 8 caracteres',
            newLetters: 'A nova senha deve conter pelo menos uma letra',
            newNumbers: 'A nova senha deve conter pelo menos um número',
            passwordMatch: 'As senhas não coincidem'
        },
        buttons: {
            change: 'Alterar senha',
            changing: 'Alterando senha...'
        },
        success: {
            title: 'Senha alterada',
            changed: 'Sua senha foi alterada com sucesso'
        },
        error: {
            title: 'Erro',
            changeFailed: 'Falha ao alterar a senha. Verifique sua senha atual e tente novamente.',
            validationFailed: 'Falha na validação da senha'
        }
    },
    avatar: {
        currentAvatar: 'Foto de perfil atual',
        description: 'Ela será exibida no seu perfil e nos seus comentários',
        sizeInfo: 'O avatar será redimensionado para 100x100 pixels',
        dragDrop: 'Arraste e solte uma imagem aqui ou clique para procurar',
        fileTypes: 'PNG, JPG ou GIF de até 2 MB',
        browse: 'Procurar arquivos',
        selectFile: 'Selecionar um arquivo',
        upload: 'Enviar foto',
        uploading: 'Enviando...',
        success: {
            title: 'Sucesso',
            uploaded: 'Sua foto de perfil foi atualizada'
        },
        error: {
            title: 'Erro',
            invalidType: 'Tipo de arquivo inválido. Envie um PNG, JPG ou GIF',
            tooLarge: 'O arquivo é muito grande. O tamanho máximo é 2 MB',
            uploadFailed: 'Falha ao enviar a foto de perfil'
        }
    },
    authentication: {
        title: 'Status da autenticação'
    },
    success: {
        title: 'Sucesso',
        updated: 'Seu perfil foi atualizado'
    },
    error: {
        title: 'Erro',
        loadFailed: 'Falha ao carregar os dados do perfil',
        updateFailed: 'Falha ao atualizar o perfil',
        validationFailed: 'Falha na validação do perfil'
    }
}
