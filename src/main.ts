/**
 * Some predefined delay values (in milliseconds).
 */
import random from "@utils/utils";
import { ExternalServiceProvider } from "@services/externalService";

export enum Delays {
  Short = 500,
  Medium = 2000,
  Long = 5000,
}

export enum RandomCollection {
  RANDOM = "RANDOM",
  SUPERRANDOM = "SUPERRANDOM"
}
/**
 * Returns a Promise<string> that resolves after a given time.
 *
 * @param {string} name - A name.
 * @param {number=} [delay=Delays.Medium] - A number of milliseconds to delay resolution of the Promise.
 * @returns {Promise<string>}
 */
function delayedHello(
  name: string,
  delay: number = Delays.Medium,
): Promise<string> {
  console.log(RandomCollection.RANDOM);
  console.log(random);

  return new Promise((resolve: (value?: string) => void) =>
    setTimeout(() => resolve(`Hello, ${name}`), delay),
  );
}
const externalService = new ExternalServiceProvider();
// Please see the comment in the .eslintrc.json file about the suppressed rule!
// Below is an example of how to use ESLint errors suppression. You can read more
// at https://eslint.org/docs/latest/user-guide/configuring/rules#disabling-rules

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-explicit-any
export async function greeter(name: any) {
  externalService.deleteService("something");
  // The name parameter should be of type string. Any is used only to trigger the rule.
  return await delayedHello(name, Delays.Long);
}
greeter("some")