export const ProviderEnum = {
    Google: 'google',
    Facebook: 'facebook',
    Github: 'github',
    Email: 'email',
    Twitter: 'twitter'
}

export type ProviderEnumType = keyof typeof ProviderEnum;