import React, { useState, useEffect } from 'react'
import { useLegacyTable, getCoreRowModel, getPaginationRowModel } from '@tanstack/react-table/legacy';
import { flexRender } from '@tanstack/react-table';
import { toast } from 'react-toastify';
import Router from 'next/router';
import styled from 'styled-components'

//component css
const Styles = styled.div`
  padding: 1rem;

  table {
    border-spacing: 0;
    border: 1px solid black;

    tr {
      :last-child {
        td {
          border-bottom: 0;
        }
      }
    }

    th,
    td {
      margin: 0;
      padding: 0.5rem;
      border-bottom: 1px solid black;
      border-right: 1px solid black;

      :last-child {
        border-right: 0;
      }
    }
  }

  .pagination {
    padding: 0.5rem;
  }
`
//component
function Table({ columns, data }) {
  const table = useLegacyTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
  })
  const { pageIndex, pageSize } = table.getState().pagination

  return (
    <>
      <table>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id}>
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
          {'<<'}
        </button>{' '}
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          {'<'}
        </button>{' '}
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          {'>'}
        </button>{' '}
        <button onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
          {'>>'}
        </button>{' '}
        <span>
          Page{' '}
          <strong>
            {pageIndex + 1} of {table.getPageCount() || 1}
          </strong>{' '}
        </span>
        <span>
          | Go to page:{' '}
          <input
            type="number"
            defaultValue={pageIndex + 1}
            onChange={e => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0
              table.setPageIndex(page)
            }}
            style={{ width: '100px' }}
          />
        </span>{' '}
        <select
          value={pageSize}
          onChange={e => {
            table.setPageSize(Number(e.target.value))
          }}
        >
          {[10, 20, 30, 40, 50].map(pageSize => (
            <option key={pageSize} value={pageSize}>
              Show {pageSize}
            </option>
          ))}
        </select>
      </div>
    </>
  )
}

//Ir até edit user
const handleEdit = (idParam) => {
  Router.push(`/user/users/${idParam}`);
}

//Deletar usuário
const handleDelete = (idParam) => {
  fetch(`users/${idParam}`, {
    method: 'DELETE',
    mode: 'cors',
      headers: {
        'Content-Type': 'application/json;charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Authorization': ''
      },
  })
  .then(() => {
      toast.success('Usuário deletado com sucesso!');
      setTimeout(() => {
        location.reload();
      }, 500);
  }).catch(function(error) {
    return toast.error(error instanceof Error ? error.message : 'Erro inesperado');
  });
}

function List() {

  const [data, setData] = useState([]);

  useEffect(() => {
    getUsers();
  }, []);

  const columns = React.useMemo(
      () => [
          {
            header: 'Id',
            accessorKey: 'id',
          },
          {
            header: 'Nome',
            accessorKey: 'name',
          },
          {
            header: 'e-mail',
            accessorKey: 'email',
          },
          {
            header: 'Opções',
            accessorKey: 'situation',
            cell: ({ row }) => (
              <div>
                  <button onClick={() => handleEdit(row.original.id)}>
                    <i className="fas fa-edit"></i>
                  </button>
                  <button onClick={() => handleDelete(row.original.id)}>
                    <i className="fa fa-trash"></i>
                  </button>
              </div>
          )
          },
        ],
      []
  )

  const getUsers = () => {
    
    fetch(`users`, {
      method: 'GET',
      mode: 'cors',
        headers: {
          'Content-Type': 'application/json;charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Authorization': ''
        },
    })
    .then((res) => res.json())
        .then((data) =>   {
          console.log(data)
          return setData(data.data ? data.data : []);
        })
        .catch(function(error) {
          return setData([]);
        });
  }

  return (
    <Styles>
      <Table columns={columns} data={data} />
    </Styles>
  )
}

export default List