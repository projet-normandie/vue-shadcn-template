// src/features/auth/i18n/locales/zh-cn/profile.ts

export default {
    title: '个人资料设置',
    subtitle: '管理您的账户设置和偏好',
    tabs: {
        info: '个人信息',
        avatar: '头像',
        password: '密码'
    },
    fields: {
        username: '用户名',
        email: '电子邮箱',
        language: '首选语言'
    },
    placeholders: {
        username: '请输入用户名',
        email: '请输入电子邮箱',
        language: '请选择首选语言'
    },
    descriptions: {
        username: '您的用户名将对其他用户可见',
        email: '我们绝不会与他人共享您的电子邮箱',
        language: '选择界面语言'
    },
    validation: {
        required: '此字段为必填项',
        usernameLength: '用户名至少需要 3 个字符',
        usernameMax: '用户名最多 20 个字符',
        usernameFormat: '用户名只能包含字母、数字和下划线',
        emailFormat: '请输入有效的电子邮箱',
        passwordLength: '密码至少需要 8 个字符'
    },
    buttons: {
        save: '保存更改',
        saving: '保存中...',
        cancel: '取消'
    },
    password: {
        fields: {
            current: '当前密码',
            new: '新密码',
            confirm: '确认新密码'
        },
        placeholders: {
            current: '请输入当前密码',
            new: '请输入新密码',
            confirm: '请再次输入新密码'
        },
        descriptions: {
            requirements: '密码至少需要 8 个字符，且包含字母和数字'
        },
        validation: {
            currentRequired: '请输入当前密码',
            newLength: '新密码至少需要 8 个字符',
            newLetters: '新密码必须至少包含一个字母',
            newNumbers: '新密码必须至少包含一个数字',
            passwordMatch: '两次输入的密码不一致'
        },
        buttons: {
            change: '更改密码',
            changing: '正在更改密码...'
        },
        success: {
            title: '密码已更改',
            changed: '您的密码已成功更改'
        },
        error: {
            title: '错误',
            changeFailed: '更改密码失败。请检查当前密码后重试。',
            validationFailed: '密码验证失败'
        }
    },
    avatar: {
        currentAvatar: '当前头像',
        description: '将显示在您的个人资料和评论中',
        sizeInfo: '头像将调整为 100x100 像素',
        dragDrop: '将图片拖放到此处，或点击浏览',
        fileTypes: 'PNG、JPG 或 GIF，最大 2MB',
        browse: '浏览文件',
        selectFile: '选择文件',
        upload: '上传头像',
        uploading: '上传中...',
        success: {
            title: '成功',
            uploaded: '您的头像已更新'
        },
        error: {
            title: '错误',
            invalidType: '文件类型无效。请上传 PNG、JPG 或 GIF',
            tooLarge: '文件过大。最大为 2MB',
            uploadFailed: '上传头像失败'
        }
    },
    authentication: {
        title: '认证状态'
    },
    success: {
        title: '成功',
        updated: '您的个人资料已更新'
    },
    error: {
        title: '错误',
        loadFailed: '加载个人资料失败',
        updateFailed: '更新个人资料失败',
        validationFailed: '个人资料验证失败'
    }
}
