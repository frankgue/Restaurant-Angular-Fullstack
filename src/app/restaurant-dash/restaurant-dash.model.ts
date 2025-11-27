export class RestaurantDash {
  id: string =
    crypto
      .randomUUID()
      .replace(/-/g, '')
      .split('')
      .reduce((acc, v) => acc + parseInt(v, 5).toString(), '');
  name: string = '';
  email: string = '';
  mobile: string = '';
  address: string = '';
  services: string = '';
}
