/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string | object = string> {
      hrefInputParams: { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/`; params?: Router.UnknownInputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `/Vault/empty`; params?: Router.UnknownInputParams; } | { pathname: `/Vault`; params?: Router.UnknownInputParams; } | { pathname: `/Vault/Add`; params?: Router.UnknownInputParams; } | { pathname: `/Vault/Add/Manual`; params?: Router.UnknownInputParams; } | { pathname: `/Vault/Add/Scanner`; params?: Router.UnknownInputParams; };
      hrefOutputParams: { pathname: Router.RelativePathString, params?: Router.UnknownOutputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownOutputParams } | { pathname: `/`; params?: Router.UnknownOutputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownOutputParams; } | { pathname: `/Vault/empty`; params?: Router.UnknownOutputParams; } | { pathname: `/Vault`; params?: Router.UnknownOutputParams; } | { pathname: `/Vault/Add`; params?: Router.UnknownOutputParams; } | { pathname: `/Vault/Add/Manual`; params?: Router.UnknownOutputParams; } | { pathname: `/Vault/Add/Scanner`; params?: Router.UnknownOutputParams; };
      href: Router.RelativePathString | Router.ExternalPathString | `/${`?${string}` | `#${string}` | ''}` | `/_sitemap${`?${string}` | `#${string}` | ''}` | `/Vault/empty${`?${string}` | `#${string}` | ''}` | `/Vault${`?${string}` | `#${string}` | ''}` | `/Vault/Add${`?${string}` | `#${string}` | ''}` | `/Vault/Add/Manual${`?${string}` | `#${string}` | ''}` | `/Vault/Add/Scanner${`?${string}` | `#${string}` | ''}` | { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/`; params?: Router.UnknownInputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `/Vault/empty`; params?: Router.UnknownInputParams; } | { pathname: `/Vault`; params?: Router.UnknownInputParams; } | { pathname: `/Vault/Add`; params?: Router.UnknownInputParams; } | { pathname: `/Vault/Add/Manual`; params?: Router.UnknownInputParams; } | { pathname: `/Vault/Add/Scanner`; params?: Router.UnknownInputParams; };
    }
  }
}
