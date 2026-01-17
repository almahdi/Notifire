import { decodeBase64Url } from "$std/encoding/base64url.ts";

export async function getNotifications() {
  const registration = await navigator.serviceWorker.ready;
  return await registration.getNotifications();
}

export function askPermission(): Promise<void> {
  return new Promise(function (resolve, reject) {
    const permissionResult = Notification.requestPermission(function (result) {
      resolve(result);
    });

    if (permissionResult) {
      permissionResult.then(resolve, reject);
    }
  }).then(function (permissionResult) {
    if (permissionResult !== "granted") {
      throw new Error("We weren't granted permission.");
    }
  });
}

export async function subscribeUserToPush(PUBLIC_KEY: string) {
  if (!PUBLIC_KEY) {
    throw new Error("No public key");
  }
  const registration = await navigator.serviceWorker.ready;
  const subscribeOptions = {
    userVisibleOnly: true,
    applicationServerKey: decodeBase64Url(PUBLIC_KEY),
  };
  const pushSubscription = await registration.pushManager.subscribe(
    subscribeOptions,
  );
  return pushSubscription;
}
