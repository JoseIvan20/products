import { useMemo } from 'react'
import useProduct from '../hooks/useProduct'
import type { Product } from '../schemas/product-schema'
import Table from '../components/table/Table'
import type { ColumnDef } from '@tanstack/react-table'
import { Box, FileEditIcon, PlusCircle } from 'lucide-react'
import LoadingErrorHandler from '../components/chargeView/LoadingErrorHandler'

const Home = () => {

  // Hooks
  const {
    products,
    isLoading,
    isError,
    error
  } = useProduct()

  // Ocultar el id de los productos
  const numberedProducts = useMemo(() => {
    return products.map((usr: Product, index: number) => ({
      ...usr,
      consecutiveNumber: index + 1,
    }))
  }, [products])

  const handleClick = (product: any) => {
    console.log(product)
  }

  const columns: ColumnDef<Product>[] = [
    {
      header: 'ID',
      accessorKey: "consecutiveNumber",
      enableColumnFilter: false,
    },
    {
      header: 'Nombre',
      accessorKey: 'name',
      enableColumnFilter: false,
    },
    {
      header: 'Costo',
      accessorKey: 'price',
      enableColumnFilter: false,
    },
    {
      header: 'Acciones',
      id: 'actions',
      cell: ({ row }) => (
        <div className="flex gap-2">
          <button
            className="bg-sky-100 text-sky-700 rounded-md p-1.5 hover:bg-sky-200 hover:shadow duration-300 cursor-pointer"
            onClick={() => handleClick(row.original)}
            title="Editar"
          >
            <FileEditIcon size={22} />
          </button>
        </div>
      )
    },
  ]

  const contentUsers = (
    <>
      <Table
        data={numberedProducts}
        columns={columns}
        title="Usuarios"
        paragraph="Aquí podrás administrar todos los usuarios existentes"
        icon={Box}
        enabledButton
        iconButton={PlusCircle}
        buttonText="Agregar Producto"
      />
    </>
  )

  return (
    <div>
      <LoadingErrorHandler
        isLoading={isLoading}
        isError={isError}
        error={error}
        loadingMessage="Cargando productoa..."
      >
        {contentUsers}
      </LoadingErrorHandler>
    </div>
  )
}

export default Home