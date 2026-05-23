// 购买数字专辑

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    business: 'Album',
    paymentMethod: Silian_query.payment,
    digitalResources: JSON.stringify([
      {
        business: 'Album',
        resourceID: Silian_query.id,
        quantity: Silian_query.quantity,
      },
    ]),
    from: 'web',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/ordering/web/digital`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
