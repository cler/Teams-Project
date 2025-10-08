export const ProviderEnum = {
    Google: 'GOOGLE',
    Facebook: 'FACEBOOK',
    Github: 'GITHUB',
    Email: 'EMAIL',
    Twitter: 'TWITTER'
}

export type ProviderEnumType = keyof typeof ProviderEnum;