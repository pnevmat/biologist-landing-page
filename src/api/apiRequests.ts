// const getShopData = async () => {
// 	const env = import.meta.env;
// 	// 1. Делаем ваши параллельные запросы к Payload CMS
//   const response = await Promise.all([
//     (await fetch(`${env.CMS_URL}/api/products?limit=100`)).json(),
//     (await fetch(`${env.CMS_URL}/api/categories?limit=100&depth=1`)).json()
//   ]);
// 	const shopData = await Promise.resolve(response);

// 	return shopData;
// }

export default () => {};
