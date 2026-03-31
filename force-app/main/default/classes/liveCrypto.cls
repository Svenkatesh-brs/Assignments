public with sharing class liveCrypto {

@AuraEnabled(cacheable=true)
public static CryptoDataResponse getCryptoData() {

    CryptoDataResponse responseWrapper = new CryptoDataResponse();

    try {
        responseWrapper.topCoins = fetchTopCoins();
        responseWrapper.bitcoinPrices = fetchPriceData('bitcoin');
        responseWrapper.ethereumPrices = fetchPriceData('ethereum');

    } catch (Exception e) {
        throw new AuraHandledException('Error fetching crypto data: ' + e.getMessage());
    }

    return responseWrapper;
}

// 🔹 Top 5 Coins
private static List<CoinData> fetchTopCoins() {

    HttpRequest req = new HttpRequest();
    req.setEndpoint('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1');
    req.setMethod('GET');

    HttpResponse res = new Http().send(req);

    if (res.getStatusCode() != 200) {
        throw new AuraHandledException('Failed to fetch top coins');
    }

    List<Object> coins = (List<Object>) JSON.deserializeUntyped(res.getBody());
    /* Returned data will look like:
     [
       {
         "id": "bitcoin",
         "symbol": "btc",
         "name": "Bitcoin",
         "current_price": 50000,
         "market_cap": 900000000000,
         "price_change_percentage_24h": 2.5,
       },
       ...
     ] */
    List<CoinData> result = new List<CoinData>();

    for (Object coin : coins) {
        Map<String, Object> c = (Map<String, Object>) coin;

        CoinData cd = new CoinData();
        cd.name = (String) c.get('name');
        cd.symbol = (String) c.get('symbol');
        cd.price = Decimal.valueOf(String.valueOf(c.get('current_price')));
        // cd.price = c.get('current_price');
        cd.marketCap = Decimal.valueOf(String.valueOf(c.get('market_cap')));
        cd.change24h = Decimal.valueOf(String.valueOf(c.get('price_change_percentage_24h')));

        result.add(cd);
    }

    return result;
}

// 🔹 Price Data (✅ FIXED HERE)
private static List<PricePoint> fetchPriceData(String coinId) {

    HttpRequest req = new HttpRequest();
    req.setEndpoint('https://api.coingecko.com/api/v3/coins/' + coinId + '/market_chart?vs_currency=usd&days=7');
    req.setMethod('GET');

    HttpResponse res = new Http().send(req);

    if (res.getStatusCode() != 200) {
        throw new AuraHandledException('Failed to fetch price data');
    }

    Map<String, Object> data = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());

    /* Returned data will look like:
     {
       "prices": [
         [1622505600000, 50000],
         [1622592000000, 51000],
         ...
       ],
       ...
     } */

    List<Object> prices = (List<Object>) data.get('prices');

    List<PricePoint> result = new List<PricePoint>();

    for (Object p : prices) {
        List<Object> pair = (List<Object>) p;

        PricePoint point = new PricePoint();
        point.timestamp = (Long) pair[0];
        point.price = Decimal.valueOf(String.valueOf(pair[1]));

        result.add(point);
    }

    return result;
}

// 🔹 Wrapper Classes
public class CoinData {
    @AuraEnabled public String name;
    @AuraEnabled public String symbol;
    @AuraEnabled public Decimal price;
    @AuraEnabled public Decimal marketCap;
    @AuraEnabled public Decimal change24h;
}

public class PricePoint {
    @AuraEnabled public Long timestamp;
    @AuraEnabled public Decimal price;
}

public class CryptoDataResponse {
    @AuraEnabled public List<CoinData> topCoins;
    @AuraEnabled public List<PricePoint> bitcoinPrices;
    @AuraEnabled public List<PricePoint> ethereumPrices;
}

}
