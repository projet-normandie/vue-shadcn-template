// src/features/auth/i18n/locales/ja/profile.ts

export default {
    title: 'プロフィール設定',
    subtitle: 'アカウントの設定と環境設定を管理します',
    tabs: {
        info: '個人情報',
        avatar: 'プロフィール画像',
        password: 'パスワード'
    },
    fields: {
        username: 'ユーザー名',
        email: 'メールアドレス',
        language: '使用言語'
    },
    placeholders: {
        username: 'ユーザー名を入力してください',
        email: 'メールアドレスを入力してください',
        language: '使用する言語を選択してください'
    },
    descriptions: {
        username: 'ユーザー名は他のユーザーに表示されます',
        email: 'メールアドレスを第三者と共有することはありません',
        language: 'インターフェースの言語を選択してください'
    },
    validation: {
        required: 'この項目は必須です',
        usernameLength: 'ユーザー名は3文字以上で入力してください',
        usernameMax: 'ユーザー名は20文字以内で入力してください',
        usernameFormat: 'ユーザー名に使用できるのは英字、数字、アンダースコアのみです',
        emailFormat: '有効なメールアドレスを入力してください',
        passwordLength: 'パスワードは8文字以上で入力してください'
    },
    buttons: {
        save: '変更を保存',
        saving: '保存中...',
        cancel: 'キャンセル'
    },
    password: {
        fields: {
            current: '現在のパスワード',
            new: '新しいパスワード',
            confirm: '新しいパスワード（確認）'
        },
        placeholders: {
            current: '現在のパスワードを入力してください',
            new: '新しいパスワードを入力してください',
            confirm: '新しいパスワードをもう一度入力してください'
        },
        descriptions: {
            requirements: 'パスワードは英字と数字を含む8文字以上で入力してください'
        },
        validation: {
            currentRequired: '現在のパスワードは必須です',
            newLength: '新しいパスワードは8文字以上で入力してください',
            newLetters: '新しいパスワードには英字を1文字以上含めてください',
            newNumbers: '新しいパスワードには数字を1文字以上含めてください',
            passwordMatch: 'パスワードが一致しません'
        },
        buttons: {
            change: 'パスワードを変更',
            changing: 'パスワードを変更中...'
        },
        success: {
            title: 'パスワードを変更しました',
            changed: 'パスワードが正常に変更されました'
        },
        error: {
            title: 'エラー',
            changeFailed: 'パスワードを変更できませんでした。現在のパスワードを確認して、もう一度お試しください。',
            validationFailed: 'パスワードの検証に失敗しました'
        }
    },
    avatar: {
        currentAvatar: '現在のプロフィール画像',
        description: 'プロフィールとコメントに表示されます',
        sizeInfo: 'アバターは100x100ピクセルにリサイズされます',
        dragDrop: 'ここに画像をドラッグ＆ドロップするか、クリックして選択してください',
        fileTypes: 'PNG、JPG、GIF（最大2MB）',
        browse: 'ファイルを参照',
        selectFile: 'ファイルを選択',
        upload: '画像をアップロード',
        uploading: 'アップロード中...',
        success: {
            title: '成功',
            uploaded: 'プロフィール画像を更新しました'
        },
        error: {
            title: 'エラー',
            invalidType: '無効なファイル形式です。PNG、JPG、GIFのいずれかをアップロードしてください',
            tooLarge: 'ファイルが大きすぎます。最大サイズは2MBです',
            uploadFailed: 'プロフィール画像をアップロードできませんでした'
        }
    },
    authentication: {
        title: '認証ステータス'
    },
    success: {
        title: '成功',
        updated: 'プロフィールを更新しました'
    },
    error: {
        title: 'エラー',
        loadFailed: 'プロフィールデータを読み込めませんでした',
        updateFailed: 'プロフィールを更新できませんでした',
        validationFailed: 'プロフィールの検証に失敗しました'
    }
}
