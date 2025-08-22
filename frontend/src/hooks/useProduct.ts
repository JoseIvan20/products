import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../api/api"


const useProduct = () => {

  // Query produc
  const queryProducts = useQuery({
    queryFn: getProducts,
    queryKey: ['products'],
    retry: 1
  })

  return {
    products: queryProducts.data || [],
    isLoading: queryProducts.isLoading,
    isError: queryProducts.isError,
    error: queryProducts.error,
  }
}

export default useProduct

