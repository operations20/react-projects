import {use, useEffect , useState} from "react";

function useCurrencyInfo(currency) {
    const [data, setData] = useState({});
    useEffect(() => {
        fetch(`https://v6.exchangerate-api.com/v6/8d1e7513b94e9fcfa9aaf3f1/latest/${currency}`)
        .then(res => res.json())
        .then(res => {
            console.log(res.conversion_rates);
            setData(res.conversion_rates);
        })
    }, [currency]);
    console.log(data);
    return data;
}

export default useCurrencyInfo;