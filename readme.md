# Steps

1.load dom and get all ids

2.When we click on weatherBtn need to fetch so addEventLister click on it

3.After clicking i want to grab cityName

4.Incase no city return empty

5.After city need to web request(API)

6.OpenWeather app account get apiKey and store in variable

7.we don't know how to make requests so make making two functions fetchdata and displayweather data for success

8.Another function showError message for errors

9.To display error we need add css style hidden class. Add classList(css) to weatherInfo and remove to already hidden for ErrorMessage

10.The web request may throw an error so use try Catch atleast.// Server/database is always in another continent

11.using try catch(showError()) and for want to you want to try fetchedData(city) use await to use wait the fun must be async so add async and store in variable and displayWeatherData(variable)

12.Learn how to fetchWeatherData using apis

13.create a variable url to store our api link using city and api key

14.pass url to fetch method(/ keyword)  using await to reslove the promise console logs(response)

15.if response is not ok(true) throw error

16.here response in Object(data form) so await and conver t json and store in data variable and return it

17.in displayWeaterdata fun log data what is data to see and response of it

18.destructure the data what we need.

19.Understand data types which one is obj and which is array

20.see textContent of destructed data

21.remove hidden css list to see naes on web page and add hidden to error

22.repeat ofr temprature display temp,description

23.


JSON Formater
